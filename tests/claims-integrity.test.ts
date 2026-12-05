import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * `docs/AI_WORKING_RULES.md` §1 forbids inventing "security guarantees, SLAs,
 * or deployment counts". A review of the live site after launch found them
 * anyway, in the places people read last: the footer on every page, the nav
 * bar, the hero, the team page and an "edge telemetry" dialog that listed
 * datacentres in Riyadh, Dubai and Jeddah with latencies, a 90-day uptime and
 * an incident count. The site runs on one VPS and had been live for hours.
 *
 * Each pattern below is a claim that was once shipped and removed. The test
 * reads every source file a visitor can see, so reintroducing one fails the
 * build rather than waiting for the next review to notice.
 */

const SRC = fileURLToPath(new URL('../src', import.meta.url));

function* sourceFiles(dir: string): Generator<string> {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* sourceFiles(path);
    else if (/\.(ts|tsx)$/.test(entry)) yield path;
  }
}

const FORBIDDEN: Array<{ claim: string; pattern: RegExp }> = [
  { claim: 'an availability percentage (99.9x%)', pattern: /99\.9+\s*%/ },
  { claim: 'an SLA presented with a number', pattern: /SLA\s*99/i },
  {
    claim: 'a named cloud region or datacentre we do not run',
    pattern: /me-central\d|eu-central\d|Riyadh \(|Dubai \(|Jeddah \(|Frankfurt \(/,
  },
  {
    claim: 'a measured-looking uptime or incident readout',
    pattern: /90d Uptime|Active Incidents|Live latency and availability telemetry/,
  },
  {
    claim: 'a "production ready" or "verified" architecture stamp',
    pattern: /PRODUCTION READY|Verified GCC|معمارية معتمدة/,
  },
  { claim: 'a team location we cannot show', pattern: /GCC-Based Engineering|مقره الخليج/ },
  {
    claim: 'a regional compliance or data-sovereignty promise',
    pattern: /Sovereign Cloud|سيادة البيانات والاستضافة|full compliance with local regulatory/i,
  },
  {
    claim: 'an encryption-at-rest or zero-trust claim',
    pattern: /AES-256|Zero-trust architecture/i,
  },
  {
    claim: 'a client, project or years-of-experience count',
    pattern:
      /عميل راض|Satisfied Clients|مشروع ناجح|Successful Projects|سنوات من الخبرة|Years Experience/,
  },
  { claim: 'an unattributed customer quote', pattern: /صوت من الميدان|Frontline Voice/ },
  {
    claim: 'an "achieved impact" figure with no client behind it',
    pattern: /الأثر التشغيلي المحقق/,
  },
  // Stock footage was presented as a "simulation of Novixa's unified system"
  // with sub-second, hands-free processing (ProblemTransformation, 2026-11).
  {
    claim: 'a latency figure for a system nobody measured',
    pattern: /sub-second latency|في أقل من ثانية واحدة دون أي تدخل/i,
  },
  // Guessed handles: x.com/novixa turned out to be a stranger's account.
  {
    claim: 'a social profile Novixa does not own',
    pattern:
      /x\.com\/novixa\b|twitter\.com\/novixa\b|github\.com\/novixa\b|linkedin\.com\/company\/novixa\b/,
  },
  // Hot-linked third-party media: a privacy leak to the host on every visit,
  // and it breaks the day the host moves the file.
  { claim: 'media hot-linked from a stock-footage host', pattern: /assets\.mixkit\.co/ },
  // 2026-11-21 audit: invented outcome percentages on solutions, industries
  // and products (60% savings, 80% fewer no-shows, +40% collections...).
  {
    claim: 'a cost-saving percentage',
    pattern: /(saving|Save) over \d+%|توفير أكثر من \d+%|توفر \d+% من التكلفة/i,
  },
  {
    claim: 'an invented outcome percentage',
    pattern: /بنسبة \d+%|\d+% (faster|reduction|drop|boost|higher|no-show)/i,
  },
  {
    claim: 'an industry card labelled as achieved results',
    pattern: /مؤشرات الأداء المحققة|Achieved Domain Metrics/,
  },
  {
    claim: 'case-study figures labelled as measured',
    pattern: /الأثر المقاس على العمليات|Operational Impact Metrics/,
  },
  { claim: 'a fake live server status on a product page', pattern: /200 OK/ },
  { claim: 'a round-the-clock monitoring promise', pattern: /(?<!\[)24\/7|على مدار الساعة/ },
  { claim: 'a hardcoded unverified WhatsApp number in visitor UI', pattern: /wa\.me\/967781552399/ },
];

describe('visitor-facing source makes no unverifiable claims', () => {
  const files = [...sourceFiles(SRC)];

  it('found the source tree', () => {
    expect(files.length).toBeGreaterThan(100);
  });

  for (const { claim, pattern } of FORBIDDEN) {
    it(`contains no ${claim}`, () => {
      const hits = files
        .map((file) => ({ file, lines: readFileSync(file, 'utf8').split(/\r?\n/) }))
        .flatMap(({ file, lines }) =>
          lines
            .map((line, index) => ({ line, at: `${relative(SRC, file)}:${index + 1}` }))
            .filter(({ line }) => pattern.test(line))
            .map(({ at, line }) => `${at}  ${line.trim().slice(0, 100)}`)
        );
      expect(hits, `remove or substantiate:\n${hits.join('\n')}`).toEqual([]);
    });
  }
});

describe('product registry stays consistent', async () => {
  const { PRODUCTS } = await import('../src/content/data');

  it('Pulse is never presented as available or live', () => {
    const pulse = PRODUCTS.find((product) => product.id === 'pulse');
    expect(pulse?.status).toBe('CONCEPT');
  });

  it('only products with a public build carry a demo URL that opens one', () => {
    for (const product of PRODUCTS) {
      if (product.status === 'CONCEPT' || product.status === 'GUIDED_DEMO') {
        expect(product.demoUrl?.startsWith('http') ?? false, product.id).toBe(false);
      }
    }
  });

  it('the Aqar role heading counts the roles it lists', () => {
    const aqar = PRODUCTS.find((product) => product.id === 'aqar');
    const count = aqar?.roles?.length ?? 0;
    expect(count).toBe(8);
    expect(aqar?.rolesHeading?.title.en).toContain(String(count));
    expect(aqar?.rolesHeading?.title.ar).toContain(String(count));
  });

  it('screenshots are real files, and only products with a public build have them', async () => {
    const { existsSync } = await import('node:fs');
    const publicDir = fileURLToPath(new URL('../public', import.meta.url));
    for (const product of PRODUCTS) {
      for (const shot of product.screenshots ?? []) {
        expect(existsSync(join(publicDir, shot.src)), shot.src).toBe(true);
        expect(product.status === 'AVAILABLE' || product.status === 'FREE', product.id).toBe(true);
        expect(shot.url.startsWith('https://'), shot.url).toBe(true);
      }
    }
  });

  it('every product has its own closing CTA', () => {
    const headings = PRODUCTS.map((product) => product.cta.heading.en);
    expect(new Set(headings).size).toBe(PRODUCTS.length);
    for (const product of PRODUCTS) {
      if (product.id !== 'aqar') {
        expect(product.cta.heading.ar, product.id).not.toMatch(/عقار/);
      }
    }
  });
});
