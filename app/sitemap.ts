import { supabase } from '@/lib/supabase';
import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://quillabel.app';
  const locales = routing.locales; // ['en', 'zh', 'ru']
  const defaultLocale = routing.defaultLocale; // 'en'

  // Helper to build URL with optional locale prefix
  const buildUrl = (path: string, locale: string) => {
    if (locale === defaultLocale) {
      return `${baseUrl}${path}`; // no prefix for default locale
    }
    return `${baseUrl}/${locale}${path}`;
  };

  // Helper to build alternates object for a given path
  const buildAlternates = (path: string) => {
    const languages: Record<string, string> = {};
    locales.forEach(locale => {
      languages[locale] = buildUrl(path, locale);
    });
    return { languages };
  };

  // 1. Static pages
  const staticPaths = ['/', '/products', '/privacy-policy', '/terms-of-service', '/affiliate-disclosure'];
  const staticPages: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    const urlObj: any = {
      url: buildUrl(path, defaultLocale), // primary URL (English, no prefix)
      lastModified: new Date().toISOString(),
      changeFrequency: path === '/' ? 'monthly' : (path === '/products' ? 'weekly' : 'monthly'),
      priority: path === '/' ? 1.0 : (path === '/products' ? 0.9 : 0.5),
      alternates: buildAlternates(path),
    };
    staticPages.push(urlObj);
  }

  // 2. Dynamic product pages
  try {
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
      url: buildUrl(`/products/${id}`, defaultLocale), // primary URL (English)
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: buildAlternates(`/products/${id}`),
    }));

    return [...staticPages, ...productUrls];
  } catch (err) {
    console.error('Unexpected error:', err);
    return staticPages;
  }
}