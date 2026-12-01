import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_COOKIE, negotiateLocale } from '@/lib/locale-negotiation';

/**
 * Two jobs, both before any page renders.
 *
 * 1. Language for visitors who arrive without one in the URL.
 *    `/`, `/services`, `/contact/...` — every section of the site without a
 *    locale prefix — redirect to the visitor's language: their earlier choice,
 *    else their browser language, else their country, else Arabic (the rules
 *    and their tests: src/lib/locale-negotiation.ts). The redirect is a 307
 *    that no cache may keep, because two visitors asking for the same URL must
 *    be allowed different answers. URLs that already carry /ar or /en are
 *    never touched.
 *
 * 2. A real 404 for unknown locales on request-time pages.
 *    Prerendered pages get it from the [lang] layout's `dynamicParams = false`.
 *    /[lang]/faq renders per request (admin-edited FAQs), so /xx/faq answered
 *    the Arabic FAQ with HTTP 200 — a soft 404 — and notFound() inside the
 *    page could not change a status already sent. Unknown locales are
 *    rewritten here to the [lang]/[...catchall] route's real 404.
 */

/** Every top-level section under /[lang]. An unprefixed /<section> is redirected; anything else is left alone. */
const SECTIONS = new Set([
  'about',
  'contact',
  'dashboard',
  'design-system',
  'faq',
  'industries',
  'insights',
  'legal',
  'products',
  'services',
  'solutions',
  'start-project',
  'team',
  'work',
]);

/** Old or alternative paths, to their current section. */
const ALIASES: Record<string, string> = { 'about-us': 'about' };

function redirectToLocale(request: NextRequest, path: string): NextResponse {
  const { locale } = negotiateLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get('accept-language'),
    // Set by Cloudflare, which fronts novixa.dev; absent elsewhere.
    country: request.headers.get('cf-ipcountry'),
  });
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${path === '/' ? '' : path}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Accept-Language, Cookie, CF-IPCountry');
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first = '', ...rest] = pathname.split('/');

  const nextRequestHeaders = new Headers(request.headers);
  if (first === 'ar' || first === 'en') {
    nextRequestHeaders.set('x-novixa-lang', first);
  }

  const nextResponse = () => {
    const response = NextResponse.next({
      request: { headers: nextRequestHeaders },
    });
    if (first === 'ar' || first === 'en') {
      response.cookies.set('novixa-lang', first, {
        path: '/',
        sameSite: 'lax',
        httpOnly: false,
        secure: request.nextUrl.protocol === 'https:',
      });
    }
    return response;
  };

  // 1. Root and unprefixed sections → the visitor's language.
  if (pathname === '/') return redirectToLocale(request, '/');
  const section = ALIASES[first] ?? first;
  if (SECTIONS.has(section)) {
    return redirectToLocale(request, `/${[section, ...rest].join('/')}`.replace(/\/$/, ''));
  }

  // 2. Unknown locale on a request-time page → real 404. /admin/faq is its own route.
  if (
    rest.length > 0 &&
    first !== 'ar' &&
    first !== 'en' &&
    first !== 'admin' &&
    SECTIONS.has(rest[0])
  ) {
    return NextResponse.rewrite(new URL('/ar/__unknown-locale', request.url));
  }

  if (rest[0] === 'faq' && first !== 'ar' && first !== 'en' && first !== 'admin') {
    return NextResponse.rewrite(new URL('/ar/__unknown-locale', request.url));
  }

  return nextResponse();
}

export const config = {
  // Only the paths this middleware decides; never /api, /admin pages, /_next,
  // /og or static files.
  matcher: [
    '/',
    '/(ar|en)',
    '/(ar|en)/:path*',
    '/(about|about-us|contact|dashboard|design-system|faq|industries|insights|legal|products|services|solutions|start-project|team|work)',
    '/(about|about-us|contact|dashboard|design-system|faq|industries|insights|legal|products|services|solutions|start-project|team|work)/:path*',
    '/((?!admin/|api/|_next/)[^/]+)/faq',
  ],
};
