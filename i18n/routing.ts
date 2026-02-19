import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: [
    'ar', 'bn', 'cs', 'de', 'en', 'es', 'et', 'fa', 'fi', 'fr',
    'hi', 'hu', 'id', 'it', 'ja', 'ko', 'ml', 'ms', 'ne', 'nl',
    'no', 'pl', 'pt', 'ru', 'sr', 'sv', 'ta', 'th', 'tl', 'tr',
    'ur', 'vi', 'yue', 'zh'
  ],
  defaultLocale: 'en',
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];