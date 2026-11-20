import { describe, expect, it } from 'vitest';
import { ARABIC_SPEAKING_COUNTRIES, negotiateLocale, parseAcceptLanguage } from '@/lib/locale-negotiation';

describe('parseAcceptLanguage', () => {
  it('orders by weight, keeps header order on ties, and drops q=0 and *', () => {
    expect(parseAcceptLanguage('fr;q=0.5, ar-SA, en-US;q=0.9, *;q=0.1, de;q=0')).toEqual([
      { lang: 'ar', q: 1 },
      { lang: 'en', q: 0.9 },
      { lang: 'fr', q: 0.5 },
    ]);
    expect(parseAcceptLanguage('')).toEqual([]);
    expect(parseAcceptLanguage(null)).toEqual([]);
  });
});

describe('negotiateLocale', () => {
  it('honours the visitor\'s own earlier choice above everything', () => {
    expect(negotiateLocale({ cookie: 'en', acceptLanguage: 'ar', country: 'SA' })).toEqual({ locale: 'en', reason: 'cookie' });
    expect(negotiateLocale({ cookie: 'ar', acceptLanguage: 'en-GB', country: 'GB' })).toEqual({ locale: 'ar', reason: 'cookie' });
  });

  it('ignores a cookie that is not a site locale', () => {
    expect(negotiateLocale({ cookie: 'fr', acceptLanguage: 'en' }).reason).toBe('accept-language');
  });

  it('follows the browser language, by weight, before the country', () => {
    // An English phone in Riyadh reads English; an Arabic one in London reads Arabic.
    expect(negotiateLocale({ acceptLanguage: 'en-US,en;q=0.9', country: 'SA' }).locale).toBe('en');
    expect(negotiateLocale({ acceptLanguage: 'ar-GB,ar;q=0.9,en;q=0.8', country: 'GB' }).locale).toBe('ar');
    expect(negotiateLocale({ acceptLanguage: 'fr-FR,fr;q=0.9,ar;q=0.8,en;q=0.7' })).toEqual({ locale: 'ar', reason: 'accept-language' });
  });

  it('falls back to the country when the browser names neither language', () => {
    expect(negotiateLocale({ acceptLanguage: 'fr-FR', country: 'YE' })).toEqual({ locale: 'ar', reason: 'country' });
    expect(negotiateLocale({ acceptLanguage: 'de', country: 'DE' })).toEqual({ locale: 'en', reason: 'country' });
    expect(negotiateLocale({ country: 'eg' }).locale).toBe('ar');
  });

  it('treats Cloudflare\'s unknown (XX) and Tor (T1) as no country, and defaults to Arabic', () => {
    expect(negotiateLocale({ country: 'XX' })).toEqual({ locale: 'ar', reason: 'default' });
    expect(negotiateLocale({ country: 'T1' })).toEqual({ locale: 'ar', reason: 'default' });
    expect(negotiateLocale({})).toEqual({ locale: 'ar', reason: 'default' });
  });

  it('knows all 22 Arab League members', () => {
    expect(ARABIC_SPEAKING_COUNTRIES.size).toBe(22);
    for (const code of ['YE', 'SA', 'AE', 'OM', 'QA', 'KW', 'BH', 'EG']) expect(ARABIC_SPEAKING_COUNTRIES.has(code)).toBe(true);
  });
});
