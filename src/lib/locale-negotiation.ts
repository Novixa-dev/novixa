/**
 * Which language to show a visitor who arrives without one in the URL
 * (`https://novixa.dev/`, `/services`, a shared short link).
 *
 * Pure, so the rules are unit-tested rather than inferred from a browser:
 *
 *   1. Their own earlier choice — the cookie the language switch sets. A person
 *      who picked English is never sent back to Arabic by a guess.
 *   2. Their browser/device language (Accept-Language), by preference weight.
 *      The strongest signal of what someone reads: an English-language phone
 *      in Riyadh asks for English, an Arabic one in London for Arabic.
 *   3. Their country (Cloudflare's CF-IPCountry): Arab League members get
 *      Arabic, everyone else English. Only consulted when the browser named
 *      neither language.
 *   4. Arabic — Novixa's primary language — when nothing above decides.
 *
 * URLs that already carry a locale (/ar/..., /en/...) are never redirected:
 * a link someone shared must open in the language it was shared in.
 */

export type SiteLocale = 'ar' | 'en';

export const LOCALE_COOKIE = 'NEXT_LOCALE';
export const DEFAULT_LOCALE: SiteLocale = 'ar';

/** The 22 Arab League members, as ISO 3166-1 alpha-2 codes. */
export const ARABIC_SPEAKING_COUNTRIES: ReadonlySet<string> = new Set([
  'AE', 'BH', 'DJ', 'DZ', 'EG', 'IQ', 'JO', 'KM', 'KW', 'LB', 'LY',
  'MA', 'MR', 'OM', 'PS', 'QA', 'SA', 'SD', 'SO', 'SY', 'TN', 'YE',
]);

export type LocaleReason = 'cookie' | 'accept-language' | 'country' | 'default';

export function isSiteLocale(value: unknown): value is SiteLocale {
  return value === 'ar' || value === 'en';
}

/** "en-US,en;q=0.9,ar;q=0.8" → [{lang:'en',q:1},{lang:'en',q:0.9},{lang:'ar',q:0.8}], strongest first. */
export function parseAcceptLanguage(header: string | null | undefined): Array<{ lang: string; q: number }> {
  if (!header) return [];
  return header
    .split(',')
    .map((part, index) => {
      const [range, ...params] = part.trim().split(';');
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      const q = qParam ? Number(qParam.slice(2)) : 1;
      return { lang: range.trim().toLowerCase().split('-')[0], q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((entry) => entry.lang && entry.lang !== '*' && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map(({ lang, q }) => ({ lang, q }));
}

export function negotiateLocale(input: {
  cookie?: string | null;
  acceptLanguage?: string | null;
  country?: string | null;
}): { locale: SiteLocale; reason: LocaleReason } {
  if (isSiteLocale(input.cookie)) return { locale: input.cookie, reason: 'cookie' };

  const preferred = parseAcceptLanguage(input.acceptLanguage).find((entry) => isSiteLocale(entry.lang));
  if (preferred) return { locale: preferred.lang as SiteLocale, reason: 'accept-language' };

  // Cloudflare sends XX for unknown and T1 for Tor; neither is a country.
  const country = input.country?.trim().toUpperCase();
  if (country && /^[A-Z]{2}$/.test(country) && country !== 'XX' && country !== 'T1') {
    return { locale: ARABIC_SPEAKING_COUNTRIES.has(country) ? 'ar' : 'en', reason: 'country' };
  }

  return { locale: DEFAULT_LOCALE, reason: 'default' };
}
