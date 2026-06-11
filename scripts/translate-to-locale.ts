import { createClient } from '@supabase/supabase-js'
import * as deepl from 'deepl-node'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const translator = new deepl.Translator(process.env.DEEPL_API_KEY!)

const targetLocale = process.argv[2]?.toLowerCase()
if (!targetLocale) {
  console.error('Usage: npx ts-node scripts/translate-to-locale.ts <locale> (e.g., ES)')
  process.exit(1)
}

// Cast to satisfy the strict TypeScript enum
const deeplTargetLang = targetLocale.toUpperCase() as deepl.TargetLanguageCode

async function run() {
  console.log(`Starting translation for: ${targetLocale} (${deeplTargetLang})...`)

  const { data: products, error } = await supabase
    .from('products')
    .select('id, title, description')

  if (error || !products) {
    console.error('Error fetching products:', error)
    return
  }

  console.log(`Found ${products.length} products.`)

  // --- NEW: Fetch existing translations so we can skip them ---
  const { data: existingTranslations } = await supabase
    .from('product_translations')
    .select('product_id')
    .eq('locale', targetLocale);
    
  const translatedProductIds = new Set(existingTranslations?.map(t => t.product_id) || []);
  // ------------------------------------------------------------

  for (const [index, product] of products.entries()) {
    try {
      if (!product.title) continue

      // --- NEW: Skip logic ---
      if (translatedProductIds.has(product.id)) {
        console.log(`⏭️ Skipping ${product.id} – already translated to ${targetLocale}`);
        continue;
      }
      // -----------------------

      console.log(
        `[${index + 1}/${products.length}] Translating ID: ${product.id} - ${product.title.substring(0, 30)}...`
      )

      // 1. Cast result as deepl.TextResult to fix "Property 'text' does not exist" error
      const titleResult = await translator.translateText(product.title, 'en', deeplTargetLang) as deepl.TextResult;

      // 2. Handle description safely
      let descriptionText: string | null = null;
      if (product.description) {
        const descResult = await translator.translateText(product.description, 'en', deeplTargetLang) as deepl.TextResult;
        descriptionText = descResult.text;
      }

      // Upsert translation
      const { error: upsertError } = await supabase
        .from('product_translations')
        .upsert(
          {
            product_id: product.id,
            locale: targetLocale,
            title: titleResult.text,
            description: descriptionText,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'product_id, locale' }
        )

      if (upsertError) throw upsertError

      const { error: rpcError } = await supabase.rpc('add_locale_to_product', {
        p_product_id: product.id,
        p_locale: targetLocale
      })

      if (rpcError) throw rpcError

      await new Promise(resolve => setTimeout(resolve, 100))
    } catch (err) {
      console.error(`❌ Failed on product ${product.id}:`, err)
    }
  }

  console.log(`✅ Finished ${targetLocale}`)
}

run()