import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import fetch from 'node-fetch'  // v2 (CommonJS)
import path from 'path'

// Load environment variables
dotenv.config({ path: '.env.local' })

// Initialize Supabase admin client (bypasses RLS)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const BUCKET_NAME = 'product-images' // Must exist and be public

// Shape of rows we expect from the query
interface ImageRow {
  id: string
  image_url: string | null
}

// Generate a clean filename from the record ID and original URL
function getFileName(id: string, url: string): string {
  const ext = path.extname(url).split('?')[0] || '.jpg'
  return `${id}${ext}`
}

// Migrate a single table (products or specs)
async function migrateTable(table: 'products' | 'specs', idField: string) {
  console.log(`\n--- Migrating ${table} images ---`)

  const { data, error } = await supabase
    .from(table)
    .select(`${idField}, image_url`)
    // .limit(1) // uncomment for testing one row

  if (error || !data) {
    console.error(`Error fetching ${table}:`, error)
    return
  }

  // Safe cast – we already know the query succeeded and data is an array
  const rows = data as unknown as ImageRow[]

  console.log(`Found ${rows.length} ${table} to check.`)

  for (const row of rows) {
    try {
      if (!row.image_url || row.image_url.includes('supabase.co')) {
        console.log(`Skipping ${row.id}: No image or already migrated.`)
        continue
      }

      console.log(`Migrating ${table} ${row.id} ...`)

      // 1. Download the image
      const response = await fetch(row.image_url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ImageBot/1.0)' },
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      // 2. Verify it's an image
      const contentType = response.headers.get('content-type')
      if (!contentType?.startsWith('image/')) {
        throw new Error(`Not an image (Content-Type: ${contentType})`)
      }

      const arrayBuffer = await response.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)

      // 3. Upload to Supabase Storage
      const fileName = getFileName(row.id, row.image_url)
      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(fileName, buffer, { upsert: true }) // auto‑detect MIME type

      if (uploadError) throw uploadError

      // 4. Get public URL
      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(fileName)
      const newUrl = urlData.publicUrl

      // 5. Update database
      const { error: updateError } = await supabase
        .from(table)
        .update({ image_url: newUrl })
        .eq(idField, (row as any)[idField]) // dynamic key access

      if (updateError) throw updateError

      console.log(`✅ Updated ${table} ${row.id}`)

      // Small delay to avoid rate‑limiting
      await new Promise(resolve => setTimeout(resolve, 200))
    } catch (err) {
      console.error(`❌ Failed on ${table} ${row.id}:`, err)
    }
  }
}

// Main entry point
async function run() {
  console.log('Starting image migration...')
  await migrateTable('products', 'id')
  await migrateTable('specs', 'id')
  console.log('Migration complete!')
}

run()