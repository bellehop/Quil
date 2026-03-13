import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en'],
  defaultLocale: 'en',
  localePrefix: 'as-needed'   // <-- changed
});

export type Locale = (typeof routing.locales)[number];