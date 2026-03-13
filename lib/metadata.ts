import { routing } from '@/i18n/routing';

type Options = {
  locale: string;
  path: string;               // e.g., '/products/123' – must start with slash
  availableLocales?: string[]; // optional – if omitted, uses routing.locales
};

export function generatePageMetadata({ locale, path, availableLocales }: Options) {
  const defaultLocale = routing.defaultLocale;
  const allLocales = routing.locales as readonly string[];

  const localesToUse =
    Array.isArray(availableLocales) && availableLocales.length > 0
      ? availableLocales
      : allLocales;

  const languages: Record<string, string> = {};

  // Build hreflang URLs – default locale uses clean path, others include prefix
  for (const l of localesToUse) {
    languages[l] = l === defaultLocale ? path : `/${l}${path}`;
  }

  // x-default should point to the default language's canonical URL
  const canonicalPath = locale === defaultLocale ? path : `/${locale}${path}`;
  if (localesToUse.length > 0) {
    languages['x-default'] = canonicalPath;
  }

  return {
    alternates: {
      canonical: canonicalPath,
      languages,
    },
  };
}