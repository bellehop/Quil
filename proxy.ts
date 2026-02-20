import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';  // Import the full routing config
import { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const handler = createMiddleware(routing);
  return handler(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};