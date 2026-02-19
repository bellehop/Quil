import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const handler = createMiddleware({
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    localeDetection: true,
  });
  return handler(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};