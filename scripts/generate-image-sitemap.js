require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

function escapeXml(unsafe) {
  if (!unsafe) return '';
  return unsafe.replace(/[<>&'"]/g, function (c) {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Supabase URL:', supabaseUrl ? supabaseUrl : '✗ MISSING');
console.log('Supabase Key:', supabaseKey ? '✓ present' : '✗ MISSING');

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing environment variables.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function generateSitemap() {
  console.log('Fetching products...');
  const { data: products, error } = await supabase
    .from('product_details_view')
    .select('product_id, title, display_image_url')
    .not('display_image_url', 'is', null);

  if (error) {
    console.error('Supabase error:', error);
    return;
  }

  console.log(`Found ${products.length} rows.`);

  // Deduplicate by product_id
  const uniqueProducts = new Map();
  products.forEach(p => {
    if (!uniqueProducts.has(p.product_id)) {
      uniqueProducts.set(p.product_id, p);
    }
  });

  const uniqueArray = Array.from(uniqueProducts.values());
  console.log(`Found ${uniqueArray.length} unique products with images.`);

  const baseUrl = 'https://quillabel.app';
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  uniqueArray.forEach(product => {
    const escapedTitle = escapeXml(product.title);
    const escapedImageUrl = escapeXml(product.display_image_url);
    sitemap += `  <url>
    <loc>${baseUrl}/products/${product.product_id}</loc>
    <image:image>
      <image:loc>${escapedImageUrl}</image:loc>
      <image:caption>${escapedTitle}</image:caption>
    </image:image>
  </url>\n`;
  });

  sitemap += `</urlset>`;

  fs.writeFileSync('public/image-sitemap.xml', sitemap);
  console.log('✅ Image sitemap generated at public/image-sitemap.xml');
}

generateSitemap().then(() => console.log('Done.')).catch(err => console.error('Unexpected error:', err));