import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';

  const { data: products, error } = await supabase
    .from('product_details_view')
    .select('product_id, updated_at, display_image_url')
    .not('display_image_url', 'is', null);

  if (error) {
    console.error('Sitemap error:', error);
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
      url: `${baseUrl}/products/${product.product_id}`,
      lastModified: product.updated_at || new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [product.display_image_url],
    })) ?? [];

  return [...staticPages, ...productUrls];
}