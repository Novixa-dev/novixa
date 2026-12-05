import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { SOCIAL_LINKS } from '@/data/navigation';

/**
 * Locks the structured-data and social-card guarantees that carry no UI of
 * their own, so a refactor cannot silently drop them.
 *
 * The concrete regression this guards: the Organization's `sameAs` list used
 * to be a second, hand-maintained copy of the footer's social URLs. Two copies
 * drift, and a search engine then reads a profile the site never links to — or
 * misses one it does. It now derives from `SOCIAL_LINKS`, and this asserts the
 * two cannot diverge again.
 */

const ENV_KEYS = ['NEXT_PUBLIC_SITE_URL'] as const;
let saved: Record<string, string | undefined>;

beforeEach(() => {
  saved = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]));
  process.env.NEXT_PUBLIC_SITE_URL = 'https://novixa.dev';
  vi.resetModules();
});

afterEach(() => {
  for (const [k, v] of Object.entries(saved)) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
});

describe('Organization JSON-LD', () => {
  it('is identified and lists exactly the site’s real social profiles', async () => {
    const { generateOrganizationJsonLd } = await import('@/lib/metadata');
    const org = generateOrganizationJsonLd();
    expect(org['@id']).toBe('https://novixa.dev/#organization');
    expect(org.sameAs).toEqual(SOCIAL_LINKS.map((link) => link.url));
    expect(org.sameAs.length).toBeGreaterThan(0);
  });

  it('declares both site languages, headquarters address, and a structured logo', async () => {
    const { generateOrganizationJsonLd } = await import('@/lib/metadata');
    const org = generateOrganizationJsonLd('en');
    expect(org.knowsLanguage).toEqual(['ar', 'en']);
    expect(org.logo).toMatchObject({ '@type': 'ImageObject', url: 'https://novixa.dev/icon.svg' });
    expect(org.address).toMatchObject({
      '@type': 'PostalAddress',
      addressLocality: 'Mukalla',
      addressCountry: 'YE',
    });
  });
});

describe('WebSite JSON-LD', () => {
  it('points at the organization node as its publisher', async () => {
    const { generateWebSiteJsonLd } = await import('@/lib/metadata');
    const site = generateWebSiteJsonLd();
    expect(site['@id']).toBe('https://novixa.dev/#website');
    expect(site.publisher).toEqual({ '@id': 'https://novixa.dev/#organization' });
    expect(site.inLanguage).toEqual(['ar', 'en']);
  });
});

describe('constructMetadata', () => {
  it('emits a self-referential canonical and both alternates', async () => {
    const { constructMetadata } = await import('@/lib/metadata');
    const md = constructMetadata({ title: 'الخدمات', description: 'وصف', lang: 'ar', path: 'services' });
    expect(md.alternates?.canonical).toBe('https://novixa.dev/ar/services');
    expect(md.alternates?.languages).toMatchObject({
      ar: 'https://novixa.dev/ar/services',
      en: 'https://novixa.dev/en/services',
      'x-default': 'https://novixa.dev/services',
    });
  });

  it('sets a Twitter handle derived from the social links, not a hardcoded one', async () => {
    const { constructMetadata } = await import('@/lib/metadata');
    const md = constructMetadata({ title: 'Services', description: 'Description', lang: 'en', path: 'services' });
    const handle = SOCIAL_LINKS.find((link) => link.iconName === 'Twitter')?.url.replace(/.*\//, '@');
    // Next exposes the Twitter metadata as a union; read it as a plain record.
    const twitter = JSON.parse(JSON.stringify(md.twitter ?? {})) as { site?: string; creator?: string; card?: string };
    expect(twitter.site).toBe(handle);
    expect(twitter.creator).toBe(handle);
    expect(twitter.card).toBe('summary_large_image');
  });

  it('never opts a public page out of indexing', async () => {
    const { constructMetadata } = await import('@/lib/metadata');
    const md = constructMetadata({ title: 'Work', description: 'Description', lang: 'en', path: 'work' });
    expect(md.robots).toMatchObject({ index: true, follow: true });
  });

  it('bounds title tags and meta descriptions for search-result readability', async () => {
    const { constructMetadata } = await import('@/lib/metadata');
    const md = constructMetadata({
      title: 'A deliberately detailed English software engineering and digital product page title',
      description: 'A detailed bilingual engineering description '.repeat(8),
      lang: 'en',
      path: 'services/custom-software',
    });
    const title = typeof md.title === 'string'
      ? md.title
      : JSON.parse(JSON.stringify(md.title)).absolute;
    expect(title.length).toBeLessThanOrEqual(70);
    expect((md.description as string).length).toBeLessThanOrEqual(160);
  });

  it('keeps OG, Twitter, and generated image copy aligned with page metadata', async () => {
    const { constructMetadata } = await import('@/lib/metadata');
    const md = constructMetadata({
      title: 'Custom software engineering for growing businesses',
      description: 'Custom software systems built around business workflows. '.repeat(5),
      lang: 'en',
      path: 'services/custom-software',
    });
    const openGraph = JSON.parse(JSON.stringify(md.openGraph ?? {})) as {
      description: string;
      images: Array<{ url: string; width: number; height: number; type: string }>;
    };
    const twitter = JSON.parse(JSON.stringify(md.twitter ?? {})) as {
      description: string;
      images: Array<{ url: string; width: number; height: number }>;
    };
    const imageUrl = new URL(openGraph.images[0].url);

    expect(openGraph.description).toBe(md.description);
    expect(twitter.description).toBe(md.description);
    expect(imageUrl.searchParams.get('d')).toBe(md.description);
    expect(imageUrl.searchParams.get('t')).toBe(md.title);
    expect(openGraph.images[0]).toMatchObject({
      width: 1200,
      height: 630,
      type: 'image/png',
    });
    expect(twitter.images[0]).toMatchObject({ width: 1200, height: 630 });
  });

  it('does not repeat the wordmark in the homepage OG image headline', async () => {
    const { constructMetadata } = await import('@/lib/metadata');
    const md = constructMetadata({
      title: { absolute: 'Novixa — Software Engineering & Digital Products' },
      description: 'Custom business software for Yemen and the GCC.',
      lang: 'en',
    });
    const openGraph = JSON.parse(JSON.stringify(md.openGraph ?? {})) as {
      images: Array<{ url: string }>;
    };

    expect(new URL(openGraph.images[0].url).searchParams.get('t')).toBe(
      'Software Engineering & Digital Products'
    );
  });
});

describe('Article JSON-LD', () => {
  it('uses publication and modification dates supplied by the article', async () => {
    const { generateArticleJsonLd } = await import('@/lib/metadata');
    const jsonLd = generateArticleJsonLd({
      title: 'Arabic-first software',
      description: 'Engineering for Arabic audiences',
      author: 'Novixa Engineering Team',
      datePublished: '2026-11-21',
      dateModified: '2026-11-21',
      url: '/en/insights/arabic-first-software',
    });
    expect(jsonLd.datePublished).toBe('2026-11-21');
    expect(jsonLd.dateModified).toBe('2026-11-21');
  });
});

describe('robots.txt', () => {
  it('names the canonical host and keeps the private surface out', async () => {
    const robots = (await import('@/app/robots')).default;
    const result = robots();
    expect(result.host).toBe('https://novixa.dev');
    expect(result.sitemap).toBe('https://novixa.dev/sitemap.xml');
    const disallow = result.rules && (Array.isArray(result.rules) ? result.rules : [result.rules]);
    const blocked = JSON.stringify(disallow);
    expect(blocked).toContain('/admin');
    expect(blocked).toContain('/api/');
  });
});
