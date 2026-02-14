import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';

  // Fetch products that have an image – using 'id' as column name (not 'product_id')
  const { data: products, error } = await supabase
    .from('product_details_view')
    .select('id, display_image_url')  // No updated_at column? Use current date instead
    .not('display_image_url', 'is', null);

  if (error) {
    console.error('Sitemap Supabase error:', error);
    // Optionally return an error response for debugging (uncomment next line)
    // return [{ url: `${baseUrl}/error?msg=${encodeURIComponent(error.message)}`, lastModified: new Date().toISOString() }];
  }

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: new Date().toISOString(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms-of-service`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/affiliate-disclosure`, lastModified: new Date().toISOString(), changeFrequency: 'monthly', priority: 0.5 },
  ];

  const productUrls: MetadataRoute.Sitemap =
    products?.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,   // Use 'id', not 'product_id'
      lastModified: new Date().toISOString(),     // No updated_at, use current date
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [product.display_image_url],
    })) ?? [];

  return [...staticPages, ...productUrls];
}