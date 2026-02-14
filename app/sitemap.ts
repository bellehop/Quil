import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';

  // Static pages (always included)
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: new Date().toISOString(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms-of-service`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/affiliate-disclosure`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
  ];

  try {
    console.log('Fetching products for sitemap...');
    const { data: products, error } = await supabase
      .from('product_details_view')
      .select('id, display_image_url')
      .not('display_image_url', 'is', null);

    if (error) {
      console.error('Supabase error:', error);
      // Return a debug entry with error message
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
      return [
        ...staticPages,
        {
          url: `${baseUrl}/debug?message=No%20products%20found`,
          lastModified: new Date().toISOString(),
          changeFrequency: 'monthly',
          priority: 0.1,
        }
      ];
    }

    console.log(`Found ${products.length} products.`);

    const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,
      lastModified: new Date().toISOString(),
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