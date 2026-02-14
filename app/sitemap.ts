import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: new Date().toISOString(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms-of-service`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/affiliate-disclosure`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
  ];

  try {
    // Fetch products with images – use product_id, not id
    const { data: products, error } = await supabase
      .from('product_details_view')
      .select('product_id, display_image_url')
      .not('display_image_url', 'is', null);

    if (error) {
      console.error('Supabase error:', error);
      // Return debug entry for visibility
      return [
        ...staticPages,
        {
          url: `${baseUrl}/debug?error=${encodeURIComponent(error.message)}`,
          lastModified: new Date().toISOString(),
          changeFrequency: 'monthly',
          priority: 0.1,
        }
      ];
    }

    if (!products || products.length === 0) {
      console.log('No products with images found.');
      return staticPages;
    }

    // Deduplicate by product_id
    const uniqueProductMap = new Map();
    products.forEach(p => {
      if (!uniqueProductMap.has(p.product_id)) {
        uniqueProductMap.set(p.product_id, p);
      }
    });
    const uniqueProducts = Array.from(uniqueProductMap.values());

    console.log(`Found ${uniqueProducts.length} unique products with images.`);

    const productUrls: MetadataRoute.Sitemap = uniqueProducts.map((product) => ({
      url: `${baseUrl}/products/${product.product_id}`,
      lastModified: new Date().toISOString(), // fallback; add updated_at if available
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [product.display_image_url],
    }));

    return [...staticPages, ...productUrls];
  } catch (err) {
    console.error('Unexpected error:', err);
    return [
      ...staticPages,
      {
        url: `${baseUrl}/debug?error=Unexpected`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly',
        priority: 0.1,
      }
    ];
  }
}