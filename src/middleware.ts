import { NextResponse, type NextRequest } from 'next/server';

/**
 * Locale guard for public pages that render per request.
 *
 * Prerendered pages get this for free: the [lang] layout's `dynamicParams =
 * false` turns /xx/... into a 404. A request-time page does not — /xx/faq
 * rendered the Arabic FAQ with HTTP 200 (a soft 404 search engines index as a
 * duplicate), and notFound() inside the page could not change a status that
 * was already sent. So the check happens here, before rendering: an unknown
 * locale is rewritten to the [lang]/[...catchall] route, which answers a real
 * 404 with the site's not-found page.
 *
 * Scoped by `matcher` to the routes that need it; add a path there when a new
 * public page becomes request-time.
 */
export function middleware(request: NextRequest) {
  const locale = request.nextUrl.pathname.split('/')[1];
  // /admin/faq is the admin's own page, not a locale.
  if (locale === 'ar' || locale === 'en' || locale === 'admin') return NextResponse.next();
  return NextResponse.rewrite(new URL('/ar/__unknown-locale', request.url));
}

export const config = {
  // Every first segment except `admin`, whose /admin/faq is a different route.
  matcher: ['/((?!admin/)[^/]+)/faq'],
};
