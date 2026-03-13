import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  console.log('Loaded routing locales:', routing.locales); // 👈 ADD THIS
  const handler = createMiddleware(routing);
  return handler(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};