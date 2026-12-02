import { test, expect } from '@playwright/test';

/**
 * Every indexable route, in both locales, must actually serve.
 *
 * The route list is derived from the sitemap rather than hardcoded: the
 * sitemap is what search engines are told exists, so if a URL is advertised
 * there and does not serve, that is precisely the defect worth catching.
 */

async function sitemapPaths(request: import('@playwright/test').APIRequestContext) {
  const response = await request.get('/sitemap.xml');
  expect(response.status(), 'sitemap.xml must serve').toBe(200);
  const xml = await response.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(locs.length, 'sitemap must list routes').toBeGreaterThan(50);
  return locs;
}

test.describe('routing', () => {
  test('every sitemap URL serves 200', async ({ request }) => {
    const paths = await sitemapPaths(request);
    const failures: string[] = [];

    for (const path of paths) {
      const response = await request.get(path, { maxRedirects: 0 });
      if (response.status() !== 200) failures.push(`${path} → ${response.status()}`);
    }

    expect(failures, `sitemap advertises URLs that do not serve:\n${failures.join('\n')}`).toEqual([]);
  });

  test('robots.txt names an absolute sitemap URL', async ({ request }) => {
    const response = await request.get('/robots.txt');
    expect(response.status()).toBe(200);
    const body = await response.text();
    // robots.txt is prerendered at build time and therefore carries whatever
    // origin the build was given, which is not necessarily the origin serving
    // this test. The requirement is that it names an absolute sitemap URL;
    // which origin that resolves to is covered by tests/site-url.test.ts.
    expect(body).toMatch(/^Sitemap: https?:\/\/\S+\/sitemap\.xml$/m);
  });

  test('Bing site verification XML is served from the site root', async ({ request }) => {
    const response = await request.get('/BingSiteAuth.xml');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/xml');
    expect(await response.text()).toMatch(/<users>\s*<user>[^<]+<\/user>\s*<\/users>/);
  });

  test('an unknown locale 404s instead of silently serving Arabic', async ({ request }) => {
    // `[lang]` matches any segment, so without `dynamicParams = false` every
    // garbage path would soft-404 as indexable duplicate content.
    const response = await request.get('/not-a-locale', { maxRedirects: 0 });
    expect(response.status()).toBe(404);
  });

  test('a request-time page still 404s for an unknown locale', async ({ request }) => {
    // /[lang]/faq renders per request (it shows admin-edited FAQs), which
    // bypasses the layout's dynamicParams guard — the page guards itself.
    const response = await request.get('/xx/faq', { maxRedirects: 0 });
    expect(response.status()).toBe(404);
  });

  test('an unknown page under a valid locale 404s', async ({ request }) => {
    const response = await request.get('/ar/this-page-does-not-exist', { maxRedirects: 0 });
    expect(response.status()).toBe(404);
  });

  // Visitors without a locale in the URL get their own language: their earlier
  // choice, else their browser language, else their country (Cloudflare's
  // CF-IPCountry), else Arabic. src/middleware.ts + src/lib/locale-negotiation.ts.
  const rootFor = (headers: Record<string, string>, path = '/') =>
    // The request context sends no Accept-Language unless told to.
    ({ path, headers: { 'accept-language': '', ...headers } });

  for (const { name, path, headers, expected } of [
    { name: 'an Arabic browser', ...rootFor({ 'accept-language': 'ar-YE,ar;q=0.9' }), expected: '/ar' },
    { name: 'an English browser', ...rootFor({ 'accept-language': 'en-US,en;q=0.9' }), expected: '/en' },
    { name: 'an English phone in Saudi Arabia', ...rootFor({ 'accept-language': 'en-GB', 'cf-ipcountry': 'SA' }), expected: '/en' },
    { name: 'a French browser in Yemen', ...rootFor({ 'accept-language': 'fr-FR', 'cf-ipcountry': 'YE' }), expected: '/ar' },
    { name: 'a German browser in Germany', ...rootFor({ 'accept-language': 'de-DE', 'cf-ipcountry': 'DE' }), expected: '/en' },
    { name: 'no signal at all', ...rootFor({}), expected: '/ar' },
    { name: 'a saved English choice over an Arabic browser', ...rootFor({ 'accept-language': 'ar', cookie: 'NEXT_LOCALE=en' }), expected: '/en' },
    { name: 'an unprefixed section, English browser', ...rootFor({ 'accept-language': 'en' }, '/services/custom-software'), expected: '/en/services/custom-software' },
    { name: 'the /about-us alias, Arabic browser', ...rootFor({ 'accept-language': 'ar' }, '/about-us'), expected: '/ar/about' },
  ]) {
    test(`${path} sends ${name} to ${expected}`, async ({ request }) => {
      const response = await request.get(path, { headers, maxRedirects: 0 });
      expect(response.status()).toBe(307);
      expect(new URL(response.headers()['location'], 'http://x').pathname).toBe(expected);
      // Two visitors asking for the same URL may get different answers: nothing may cache it.
      expect(response.headers()['cache-control']).toContain('no-store');
      expect(response.headers()['vary']).toMatch(/Accept-Language/i);
    });
  }

  test('a URL that already names its language is never redirected', async ({ request }) => {
    const response = await request.get('/en', { headers: { 'accept-language': 'ar', cookie: 'NEXT_LOCALE=ar' }, maxRedirects: 0 });
    expect(response.status()).toBe(200);
  });

  test('the health endpoint reports readiness without leaking detail', async ({ request }) => {
    const response = await request.get('/api/health');
    expect(response.status()).toBe(200);
    expect(response.headers()['cache-control']).toContain('no-store');
    const body = await response.json();
    expect(body).toMatchObject({ status: 'ok', store: 'memory', database: 'ok' });
    expect(Object.keys(body).sort()).toEqual(['database', 'mail', 'status', 'store', 'version']);
  });
});
