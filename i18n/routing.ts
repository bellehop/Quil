import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: [
    'en', 'es', 'ar', 'bn', 'de', 'fa', 'fr', 'it', 'ja', 'ko',
    'nl', 'zh'
  ],
  defaultLocale: 'en',
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];