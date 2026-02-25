import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: [
    'en', 'es', 'ar', 'bn', 'cs', 'de', 'et', 'fa', 'fi', 'fr', 'hi', 'id', 'it', 'ja', 'ko',
    'ms', 'ne', 'nl', 'ru', 'zh'
  ],
  defaultLocale: 'en',
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];