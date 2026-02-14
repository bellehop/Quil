import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';

function escapeXml(unsafe: string): string {
  if (!unsafe) return '';
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case "'": return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: new Date().toISOString(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms-of-service`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/affiliate-disclosure`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
  ];

  try {
    const { data: products, error } = await supabase
      .from('product_details_view')
      .select('product_id, title, display_image_url')
      .not('display_image_url', 'is', null);

    if (error) {
      console.error('Supabase error:', error);
      return [...staticPages];
    }

    if (!products || products.length === 0) return staticPages;

    // Deduplicate by product_id
    const uniqueProductMap = new Map();
    products.forEach(p => {
      if (!uniqueProductMap.has(p.product_id)) {
        uniqueProductMap.set(p.product_id, p);
      }
    });
    const uniqueProducts = Array.from(uniqueProductMap.values());

    const productUrls: MetadataRoute.Sitemap = uniqueProducts.map((product) => ({
      url: `${baseUrl}/products/${product.product_id}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [escapeXml(product.display_image_url)], // 🔐 manually escaped
    }));

    return [...staticPages, ...productUrls];
  } catch (err) {
    console.error('Unexpected error:', err);
    return staticPages;
  }
}
