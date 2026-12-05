/**
 * Novixa Centralized Navigation Data
 * روابط التنقل الرئيسية وقنوات التواصل لشركة نوڤيكسا
 */

export interface NavItem {
  key: string;
  slug: string;
  labelAr: string;
  labelEn: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  iconName: 'Facebook' | 'Linkedin' | 'Github' | 'Twitter' | 'TikTok';
}

/**
 * Primary navigation.
 *
 * Kept deliberately short. Eight items plus the logo, language switch and CTA
 * is what fits before the CTA starts clipping — the desktop/mobile switch sits
 * at `xl:` for that reason (it was raised from `md:` to `lg:` for the same
 * reason once already; see AGENTS.md). Secondary clusters — industries and
 * insights — live in the footer, which is where they became reachable at all;
 * previously neither had any navigation entry anywhere.
 */
export const MAIN_NAV_ITEMS: NavItem[] = [
  { key: 'home', slug: '', labelAr: 'الرئيسية', labelEn: 'Home' },
  { key: 'services', slug: 'services', labelAr: 'الخدمات', labelEn: 'Services' },
  { key: 'solutions', slug: 'solutions', labelAr: 'الحلول الجاهزة', labelEn: 'Solutions' },
  { key: 'products', slug: 'products', labelAr: 'المنتجات', labelEn: 'Products' },
  { key: 'dashboard', slug: 'dashboard', labelAr: 'لوحة التشغيل', labelEn: 'Console' },
  { key: 'work', slug: 'work', labelAr: 'الأعمال', labelEn: 'Work' },
  { key: 'about', slug: 'about', labelAr: 'عن نوڤيكسا', labelEn: 'About' },
  { key: 'contact', slug: 'contact', labelAr: 'تواصل معنا', labelEn: 'Contact' },
];

/**
 * Only profiles the owner has confirmed are Novixa's own.
 *
 * These URLs feed the footer, the navbar, the Organization `sameAs` array and
 * the Twitter card's `site`/`creator`. Until 2026-11 the list held guessed
 * "novixa" handles on X, GitHub and LinkedIn that nobody had confirmed.
 * Checked on 2026-11-06, the X one is a stranger's personal account, so every
 * page was linking to it and telling search engines and X that it was Novixa.
 * The GitHub org is `Novixa-dev`.
 *
 * Add a profile here only once it exists and the owner has confirmed it.
 * `tests/claims-integrity.test.ts` fails the build if the guessed handles
 * come back.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61594556255556',
    iconName: 'Facebook',
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/Novixa-dev',
    iconName: 'Github',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@novixa.dev',
    iconName: 'TikTok',
  },
];
