import { routing } from '@/i18n/routing';

type Options = {
  locale: string;
  path: string;               // e.g., '/products/123'
  availableLocales?: string[]; // optional – if omitted, uses routing.locales
};

export function generatePageMetadata({ locale, path, availableLocales }: Options) {
  const defaultLocale = routing.defaultLocale;
  
  // ✅ FIX: Cast to string[] to satisfy TypeScript's strict "includes" check
  const allLocales = routing.locales as readonly string[];

  const localesToUse =
    Array.isArray(availableLocales) && availableLocales.length > 0
      ? availableLocales
      : allLocales;

  const languages: Record<string, string> = {};
  for (const l of localesToUse) {
    languages[l] = `/${l}${path}`;
  }
  if (localesToUse.length > 0) {
    languages['x-default'] = path;
  }

  const canonicalLocale = localesToUse.includes(locale) ? locale : defaultLocale;
  const canonicalPath = `/${canonicalLocale}${path}`;

  return {
    alternates: {
      canonical: canonicalPath,
      languages,
    },
  };
}
