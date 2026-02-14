const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function generateSitemap() {
  // Fetch all products that have an image
  const { data: products, error } = await supabase
    .from('product_details_view')
    .select('id, title, display_image_url')
    .not('display_image_url', 'is', null);

  if (error) throw error;

  const baseUrl = 'https://quillabel.app';
  let sitemap = <?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n;

  products.forEach(product => {
    sitemap +=   <url>
    <loc>/products/</loc>
    <image:image>
      <image:loc></image:loc>
      <image:caption></image:caption>
    </image:image>
  </url>\n;
  });

  sitemap += </urlset>;

  fs.writeFileSync('public/image-sitemap.xml', sitemap);
  console.log('✅ Image sitemap generated at public/image-sitemap.xml');
}

generateSitemap().catch(console.error);
