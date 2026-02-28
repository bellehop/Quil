import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: [
    'en', 'es', 'ar', 'bn', 'de', 'et', 'fa', 'fi', 'fr', 'hi', 'id', 'it', 'ja', 'ko',
    'ms', 'nl', 'ru', 'zh'
  ],
  defaultLocale: 'en',
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];