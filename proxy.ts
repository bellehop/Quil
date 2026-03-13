import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';

// List of old locales that should no longer exist
const LEGACY_LOCALES = [
  'ar', 'bn', 'cs', 'de', 'es', 'et', 'fa', 'fi', 'fr', 'hi', 'hu', 'id', 
  'it', 'ja', 'ko', 'ml', 'ms', 'ne', 'nl', 'no', 'pl', 'pt', 'ru', 'sr', 
  'sv', 'ta', 'th', 'tl', 'tr', 'ur', 'vi', 'yue', 'zh'
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split('/')[1];

  // Only redirect if the path starts with an OLD locale
  // e.g. /zh or /zh/something -> redirects to /
  if (firstSegment && LEGACY_LOCALES.includes(firstSegment)) {
    const url = new URL('/', request.url);
    return NextResponse.redirect(url, 301);
  }

  // Otherwise, let next-intl handle the routing normally
  const handler = createMiddleware(routing);
  return handler(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};