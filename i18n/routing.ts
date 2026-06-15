import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zh', 'ru'],
  defaultLocale: 'en',
  localePrefix: 'as-needed'   // or 'always' – whichever you prefer
});

export type Locale = (typeof routing.locales)[number];