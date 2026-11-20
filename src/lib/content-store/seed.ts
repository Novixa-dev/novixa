import {
  SERVICES,
  READY_SOLUTIONS,
  PRODUCTS,
  INDUSTRIES,
  CASE_STUDIES,
  INSIGHTS,
} from '@/content/data';
import { FAQ_ITEMS } from '@/content/faq';
import { PRODUCT_STATUS_META } from '@/lib/product-status';
import type { CampaignItem, CaseStudyItem, CatalogItem, FaqItem, InsightItem } from './types';

/**
 * The content a fresh store starts with, built from the site's own source
 * content (src/content/data.ts and faq.ts), so the admin opens on what the
 * public site actually shows.
 *
 * Shared by both stores. The Postgres store applies it idempotently: each seed
 * id is inserted at most once, ever, so an owner's edit is never overwritten
 * and a deleted seed item does not come back on the next restart.
 *
 * Deliberately NOT seeded:
 *  - partners or commissions. A previous version seeded a "certified advisory
 *    partner" at partners@novixa.dev; no such partner or mailbox exists, and a
 *    financial ledger must only ever hold real agreements.
 *  - live campaigns. The two community initiatives below are seeded as drafts:
 *    their quotas and dates are proposals the owner has not confirmed, and a
 *    public "10 places" is a promise.
 */
export interface ContentSeed {
  catalog: CatalogItem[];
  faqs: FaqItem[];
  insights: InsightItem[];
  caseStudies: CaseStudyItem[];
  campaigns: CampaignItem[];
}

export function buildContentSeed(now: string = new Date().toISOString()): ContentSeed {
  const seed: ContentSeed = { catalog: [], faqs: [], insights: [], caseStudies: [], campaigns: [] };

  // 1. Seed Services
  SERVICES.forEach((s) => {
    const id = `service-${s.id}`;
    seed.catalog.push({
      id,
      kind: 'service',
      slug: s.slug,
      title: s.title,
      description: s.subtitle,
      categoryBadge: s.categoryBadge,
      tags: s.deliverables.ar || [],
      features: s.capabilities.ar || [],
      publicRoute: `/services/${s.slug}`,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 2. Seed Solutions
  READY_SOLUTIONS.forEach((s) => {
    const id = `solution-${s.id}`;
    seed.catalog.push({
      id,
      kind: 'solution',
      slug: s.slug,
      title: s.name,
      description: s.tagline,
      categoryBadge: s.badge,
      tags: [s.deliveryTimelineBadge.ar],
      features: s.features.ar || [],
      deliveryTimelineBadge: s.deliveryTimelineBadge,
      publicRoute: `/solutions/${s.slug}`,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 3. Seed Products
  PRODUCTS.forEach((p) => {
    const id = `product-${p.id}`;
    seed.catalog.push({
      id,
      kind: 'product',
      slug: p.slug,
      title: p.name,
      description: p.tagline,
      categoryBadge: PRODUCT_STATUS_META[p.status].badge,
      tags: [p.category.ar],
      features: p.features?.ar || [],
      publicRoute: `/products/${p.slug}`,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 4. Seed Industries
  INDUSTRIES.forEach((ind) => {
    const id = `industry-${ind.id}`;
    seed.catalog.push({
      id,
      kind: 'industry',
      slug: ind.slug,
      title: ind.name,
      description: ind.description,
      categoryBadge: { ar: 'قطاع متخصص', en: 'Industry Vertical' },
      tags: ind.productModules.ar || [],
      features: ind.solutions.ar || [],
      publicRoute: `/industries/${ind.slug}`,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 5. Seed FAQs
  FAQ_ITEMS.forEach((faq, index) => {
    seed.faqs.push({
      id: faq.id,
      topic: faq.topic,
      question: faq.question,
      answer: faq.answer,
      order: index + 1,
      status: 'published',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 6. Seed Insights
  INSIGHTS.forEach((ins) => {
    seed.insights.push({
      id: ins.id,
      slug: ins.slug,
      title: ins.title,
      excerpt: ins.excerpt,
      category: ins.category,
      readTime: ins.readTime,
      date: ins.date,
      authorName: ins.author.name,
      authorRole: ins.author.role,
      status: 'published',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 7. Seed Case Studies
  CASE_STUDIES.forEach((cs) => {
    seed.caseStudies.push({
      id: cs.id,
      slug: cs.slug,
      client: cs.client,
      title: cs.title,
      industry: cs.industry,
      location: cs.location,
      caseStudyTypeLabel: cs.caseStudyTypeLabel,
      challenge: cs.challenge,
      solution: cs.solution,
      technologies: cs.technologies,
      statusLabel: cs.caseStudyTypeLabel,
      status: 'published',
      createdAt: now,
      updatedAt: now,
    });
  });

  // 8. Seed Default Approved Community Campaigns (Master Prompt §13)
  const eventCampaign: CampaignItem = {
    id: 'campaign-events',
    slug: 'community-events-websites',
    title: {
      ar: 'مواقع مجانية للفعاليات والمبادرات المعرفية والشبابية',
      en: 'Free Websites for Community & Scientific Events',
    },
    description: {
      ar: 'مبادرة نوڤيكسا لتطوير منصات ويب احترافية مخصصة للفعاليات والمؤتمرات غير الربحية في حضرموت واليمن.',
      en: 'Novixa initiative granting custom event landing pages to non-profit scientific and cultural youth events.',
    },
    eligibility: {
      ar: 'فعاليات ومؤتمرات علمية وثقافية ومبادرات شبابية غير ربحية ذات أثر مجتمعي واضح.',
      en: 'Non-profit academic, cultural, or youth initiatives with verified community impact.',
    },
    quotaLimit: 5,
    status: 'draft',
    startDate: '2026-10-01',
    endDate: '2026-12-31',
    createdAt: now,
    updatedAt: now,
  };
  seed.campaigns.push(eventCampaign);

  const devGiftCampaign: CampaignItem = {
    id: 'campaign-dev-gifts',
    slug: 'developer-gifts-portfolio',
    title: {
      ar: 'هدية نوڤيكسا التقنية — مواقع شخصية للمطورين والطلاب المتميزين',
      en: 'A Technical Gift from Novixa — Personal Websites for Developers',
    },
    description: {
      ar: 'مساعدة مطوري البرمجيات والطلاب الواعدين في بناء ملف أعمال رقمي (Portfolio) احترافي يدعم انطلاقتهم المهنية.',
      en: 'Helping promising software developers and students craft verified portfolio websites.',
    },
    eligibility: {
      ar: 'مطورون وطلاب علوم حاسوب يمتلكون مشاريع برمجية حقيقية ويرغبون في بوابة عرض احترافية.',
      en: 'Developers and CS students with active repositories seeking professional career portfolios.',
    },
    quotaLimit: 10,
    status: 'draft',
    startDate: '2026-10-01',
    endDate: '2026-11-30',
    createdAt: now,
    updatedAt: now,
  };
  seed.campaigns.push(devGiftCampaign);

  return seed;
}
