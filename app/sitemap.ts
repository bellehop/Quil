import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';

  // 1. Static pages (No /en/ prefix because of 'as-needed')
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 1.0,
      alternates: {
        languages: {
          en: baseUrl,
        },
      },
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/products`,
        },
      },
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${baseUrl}/privacy-policy`,
        },
      },
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${baseUrl}/terms-of-service`,
        },
      },
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${baseUrl}/affiliate-disclosure`,
        },
      },
    },
  ];

  try {
    // 2. Dynamic product pages
    const { data: products, error } = await supabase
      .from('product_details_view')
      .select('product_id')
      .not('display_image_url', 'is', null);

    if (error) {
      console.error('Supabase error:', error);
      return staticPages;
    }

    if (!products || products.length === 0) return staticPages;

    // Deduplicate by product_id
    const uniqueIds = [...new Set(products.map((p) => p.product_id))];

    const productUrls: MetadataRoute.Sitemap = uniqueIds.map((id) => ({
      url: `${baseUrl}/products/${id}`, // No /en/ prefix
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/products/${id}`,
        },
      },
    }));

    return [...staticPages, ...productUrls];
  } catch (err) {
    console.error('Unexpected error:', err);
    return staticPages;
  }
}