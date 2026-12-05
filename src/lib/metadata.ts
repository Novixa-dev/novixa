import { Metadata } from 'next';
import { getSiteUrl } from './site';
import { SOCIAL_LINKS } from '@/data/navigation';

export { getSiteUrl };

/**
 * The site's public social profiles, in one place.
 *
 * `SOCIAL_LINKS` already feeds the footer. Reading it here rather than
 * retyping the URLs means the structured data cannot drift from the links a
 * visitor actually sees — they were two hand-maintained copies before, and a
 * profile that exists in one and not the other is worse than no profile.
 */
const SOCIAL_URLS = SOCIAL_LINKS.map((link) => link.url);

/** An X profile URL in `SOCIAL_LINKS` → `@handle`, for the Twitter card's site/creator. None is listed today, so cards carry no handle. */
function twitterHandle(): string | undefined {
  const x = SOCIAL_LINKS.find((link) => link.iconName === 'Twitter');
  if (!x) return undefined;
  const match = x.url.match(/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)/);
  return match ? `@${match[1]}` : undefined;
}

/**
 * Builds the URL of the generated social card for a page.
 *
 * A page that returns its own `openGraph` object from `generateMetadata`
 * replaces the inherited one wholesale, which is why the file-based
 * `app/opengraph-image.tsx` never reached any page here and every share
 * rendered as a bare text card. Setting `images` explicitly on both
 * `openGraph` and `twitter` is what actually puts a card on the page.
 */
export function buildOgImageUrl({
  title,
  description,
  lang,
  eyebrow,
}: {
  title: string;
  description: string;
  lang: 'ar' | 'en';
  eyebrow?: string;
}): string {
  const params = new URLSearchParams({ t: title, d: description, l: lang });
  if (eyebrow) params.set('k', eyebrow);
  return `${getSiteUrl()}/og?${params.toString()}`;
}

function truncateMetadataText(text: string, limit: number): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= limit) return normalized;

  const clipped = normalized.slice(0, limit - 1);
  const boundary = clipped.lastIndexOf(' ');
  return `${(boundary > limit * 0.65 ? clipped.slice(0, boundary) : clipped).trim()}…`;
}

export function constructMetadata({
  title,
  description,
  lang,
  path = '',
  eyebrow,
  ogType = 'website',
  publishedTime,
  noIndex = false,
}: {
  title: string | { absolute: string };
  description: string;
  lang: 'ar' | 'en';
  path?: string;
  /** Short pill label on the generated social card (e.g. a section name). */
  eyebrow?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const baseUrl = getSiteUrl();
  const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const canonicalUrl = `${baseUrl}/${lang}${cleanPath}`;
  const alternateAr = `${baseUrl}/ar${cleanPath}`;
  const alternateEn = `${baseUrl}/en${cleanPath}`;

  const rawTitle = typeof title === 'string' ? title : title.absolute;
  const metadataTitle =
    typeof title === 'string'
      ? truncateMetadataText(title, 70)
      : { absolute: truncateMetadataText(title.absolute, 70) };
  const imageTitle = (typeof metadataTitle === 'string' ? metadataTitle : metadataTitle.absolute)
    .replace(lang === 'ar' ? /^نوڤيكسا\s*[—–-]\s*/i : /^novixa\s*[—–-]\s*/i, '')
    .trim();
  const metadataDescription = truncateMetadataText(description, 160);
  // If the title already carries the brand name (in Latin or Arabic), avoid appending it a second time.
  const hasBrand = /novixa|نوڤيكسا/i.test(rawTitle);
  const ogTitle = truncateMetadataText(
    hasBrand ? rawTitle : `${rawTitle} | ${lang === 'ar' ? 'نوڤيكسا' : 'Novixa'}`,
    100
  );

  const ogImageUrl = buildOgImageUrl({
    title: imageTitle,
    description: metadataDescription,
    lang,
    eyebrow,
  });
  const ogImage = {
    url: ogImageUrl,
    secureUrl: ogImageUrl,
    width: 1200,
    height: 630,
    alt: ogTitle,
    type: 'image/png',
  };
  const handle = twitterHandle();

  const keywords =
    lang === 'ar'
      ? [
          'نوڤيكسا',
          'شركة برمجة',
          'هندسة البرمجيات',
          'تطوير برمجيات مخصصة',
          'حلول برمجية جاهزة',
          'نظام إدارة المطاعم',
          'نظام حجز مواعيد',
          'نظام إدارة العيادات',
          'نظام عقارات',
          'استضافة سحابية مدارة',
          'تطوير منصات SaaS',
          'برمجة اليمن',
          'برمجة الخليج والسعودية',
          'تكامل الأنظمة البرمجية',
          'صيانة ودعم فني SLA',
        ]
      : [
          'Novixa',
          'Software Engineering Firm',
          'Custom Software Development',
          'Turnkey Business Solutions',
          'Restaurant POS and KDS',
          'Appointment Booking Software',
          'Clinic Management System',
          'Real Estate SaaS Platform',
          'Managed Cloud Hosting',
          'Legacy System Modernization',
          'Enterprise Architecture Middle East',
          'GCC Software Company',
        ];

  return {
    metadataBase: new URL(baseUrl),
    title: metadataTitle,
    description: metadataDescription,
    keywords,
    applicationName: 'Novixa',
    category: 'technology',
    authors: [{ name: 'Novixa Engineering Core', url: baseUrl }],
    creator: 'Novixa',
    publisher: 'Novixa',
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: alternateAr,
        en: alternateEn,
        // The unprefixed URL: src/middleware.ts sends each visitor to their
        // own language, which is what x-default is for.
        'x-default': `${baseUrl}${cleanPath || '/'}`,
      },
    },
    openGraph: {
      title: ogTitle,
      description: metadataDescription,
      url: canonicalUrl,
      siteName: lang === 'ar' ? 'نوڤيكسا | هندسة البرمجيات' : 'Novixa | Software Engineering',
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: lang === 'ar' ? ['en_US'] : ['ar_SA'],
      type: ogType,
      images: [ogImage],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: metadataDescription,
      images: [
        {
          url: ogImageUrl,
          alt: ogTitle,
          width: 1200,
          height: 630,
        },
      ],
      ...(handle ? { site: handle, creator: handle } : {}),
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generateOrganizationJsonLd(lang: 'ar' | 'en' = 'ar') {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    // A stable identifier so every reference to the company — the WebSite
    // publisher below, the Service/Article providers — can point at one node
    // instead of repeating an anonymous blob on each page.
    '@id': `${baseUrl}/#organization`,
    name: 'Novixa',
    legalName: 'Novixa',
    alternateName: 'نوڤيكسا',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/icon.svg`,
    },
    description:
      'Novixa is a software engineering and digital products company: custom business platforms, SaaS products, and system modernization for the Middle East and GCC.',
    slogan: 'Engineering software that runs real businesses across the Middle East and GCC.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mukalla',
      addressRegion: 'Hadhramout',
      addressCountry: 'YE',
    },
    areaServed: ['Yemen', 'Saudi Arabia', 'GCC', 'Middle East'],
    email: 'hello@novixa.dev',
    knowsLanguage: ['ar', 'en'],
    sameAs: SOCIAL_URLS,
    knowsAbout: [
      'Enterprise Software Architecture',
      'Multi-tenant Cloud Systems',
      'Hospitality POS & KDS',
      'Booking Engines',
      'Real-time Logistics Control',
      'B2B SaaS Engineering',
      'Automated Data & Workflow Pipelines',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'technical advisory and customer support',
        email: 'hello@novixa.dev',
        url: `${baseUrl}/${lang}/contact`,
        availableLanguage: ['Arabic', 'English'],
        areaServed: ['YE', 'SA', 'AE', 'QA', 'KW', 'OM', 'BH'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'hello@novixa.dev',
        url: `${baseUrl}/${lang}/contact`,
        availableLanguage: ['Arabic', 'English'],
        areaServed: ['YE', 'SA', 'AE', 'QA', 'KW', 'OM', 'BH'],
      },
    ],
  };
}

export function generateWebSiteJsonLd(lang: 'ar' | 'en' = 'ar') {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'Novixa',
    alternateName: ['نوڤيكسا', 'نوڤيكسا للبرمجيات', 'Novixa Engineering'],
    url: baseUrl,
    inLanguage: ['ar', 'en'],
    // Ties the site to the organization node above, so the two are read as one
    // entity rather than two unrelated things with the same name.
    publisher: { '@id': `${baseUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/${lang}/solutions?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
    })),
  };
}

export function generateAboutPageJsonLd(lang: 'ar' | 'en') {
  const baseUrl = getSiteUrl();
  const isAr = lang === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${baseUrl}/${lang}/about`,
    url: `${baseUrl}/${lang}/about`,
    inLanguage: lang,
    name: isAr ? 'عن نوڤيكسا وفلسفة الهندسة' : 'About Novixa & Engineering Philosophy',
    description: isAr
      ? 'تعرف على شركة نوڤيكسا لهندسة البرمجيات، فلسفتنا المعمارية، والتزامنا ببناء أنظمة رقمية مستقرة للأعمال في اليمن والخليج.'
      : 'Learn about Novixa, our engineering philosophy, product leadership, and commitment to high-performance enterprise systems.',
    mainEntity: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}

export function generateProductJsonLd({
  name,
  description,
  category,
  url,
  featureList,
  screenshot,
  offers,
}: {
  name: string;
  description: string;
  category?: string;
  url: string;
  featureList?: string[];
  screenshot?: string;
  offers?: { price: string; priceCurrency: string; description?: string };
}) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory: category || 'BusinessApplication',
    operatingSystem: 'Web, Cloud, iOS, Android',
    brand: {
      '@type': 'Brand',
      name: 'Novixa',
    },
    url: url.startsWith('http') ? url : `${baseUrl}${url.startsWith('/') ? url : `/${url}`}`,
    ...(featureList && featureList.length > 0 ? { featureList } : {}),
    ...(screenshot ? { screenshot: screenshot.startsWith('http') ? screenshot : `${baseUrl}${screenshot}` } : {}),
    ...(offers
      ? {
          offers: {
            '@type': 'Offer',
            price: offers.price,
            priceCurrency: offers.priceCurrency,
            ...(offers.description ? { description: offers.description } : {}),
          },
        }
      : {}),
  };
}

export function generateArticleJsonLd({
  title,
  description,
  author,
  datePublished,
  dateModified,
  url,
}: {
  title: string;
  description: string;
  /** Novixa insights are written by internal practice teams, not named
   * individuals — model the author as an Organization to stay accurate. */
  author: string;
  datePublished: string;
  dateModified?: string;
  url: string;
}) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    author: {
      '@type': 'Organization',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Novixa',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/icon.svg`,
      },
    },
    datePublished,
    ...(dateModified ? { dateModified } : {}),
    mainEntityOfPage: url.startsWith('http') ? url : `${baseUrl}${url.startsWith('/') ? url : `/${url}`}`,
  };
}

export function generateContactPageJsonLd(lang: 'ar' | 'en') {
  const baseUrl = getSiteUrl();
  const isAr = lang === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${baseUrl}/${lang}/contact`,
    url: `${baseUrl}/${lang}/contact`,
    inLanguage: lang,
    name: isAr ? 'تواصل مع نوڤيكسا' : 'Contact Novixa',
    mainEntity: {
      '@type': 'Organization',
      name: 'Novixa',
      alternateName: 'نوڤيكسا',
      url: baseUrl,
      email: 'hello@novixa.dev',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: 'hello@novixa.dev',
          availableLanguage: ['Arabic', 'English'],
          areaServed: ['YE', 'SA', 'AE', 'QA', 'KW', 'OM', 'BH'],
        },
      ],
    },
  };
}

export function generateServiceJsonLd({
  name,
  description,
  serviceType,
  url,
  lang,
}: {
  name: string;
  description: string;
  serviceType?: string;
  url: string;
  lang: 'ar' | 'en';
}) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    inLanguage: lang,
    // No `offers` block: Novixa does not publish prices for these engagements,
    // and an invented or zero price would be a false claim to search engines.
    provider: {
      '@type': 'Organization',
      name: 'Novixa',
      url: baseUrl,
    },
    areaServed: ['YE', 'SA', 'AE', 'QA', 'KW', 'OM', 'BH'],
    availableLanguage: ['Arabic', 'English'],
    url: url.startsWith('http') ? url : `${baseUrl}${url.startsWith('/') ? url : `/${url}`}`,
  };
}

/**
 * Marks up a question list as a rich result.
 *
 * Only for questions that are genuinely answered on the page — Google treats
 * FAQPage markup that does not match visible content as a policy violation,
 * and it is the kind of shortcut that costs a site its rich results entirely.
 */
export function generateFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** A catalog listing — helps search engines understand a hub page's children. */
export function generateItemListJsonLd(
  items: Array<{ name: string; url: string }>,
  listName: string
) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url.startsWith('http')
        ? item.url
        : `${baseUrl}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
    })),
  };
}
