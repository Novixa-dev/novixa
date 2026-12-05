export type Language = 'ar' | 'en';

/**
 * Canonical readiness of a product. The public label, badge colour and CTA
 * wording are all derived from this one value (`src/lib/product-status.ts`),
 * so a card, a detail page and the footer can never disagree again — the
 * footer once called Pulse "LIVE" while its own card said "Concept".
 *
 * - `AVAILABLE`   — orderable today, with a public working demo.
 * - `FREE`        — a public tool anyone can use now, at no cost.
 * - `GUIDED_DEMO` — orderable, but shown in a guided session, not a public demo.
 * - `CONCEPT`     — in discovery; no working build is offered.
 */
export type ProductStatus = 'AVAILABLE' | 'FREE' | 'GUIDED_DEMO' | 'CONCEPT';

export interface PackageTier {
  id: string;
  name: { ar: string; en: string };
  tagline: { ar: string; en: string };
  priceBadge: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  idealFor: { ar: string; en: string };
  isPopular?: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  description: { ar: string; en: string };
  scopeTitle: { ar: string; en: string };
  capabilities: { ar: string[]; en: string[] };
  deliverables: { ar: string[]; en: string[] };
  businessValue: { ar: string; en: string };
  iconName: string;
  category: 'engineering' | 'modernization' | 'infrastructure' | 'operations';
  categoryBadge: { ar: string; en: string };
  image?: string;
}

export interface ReadySolution {
  id: string;
  slug: string;
  name: { ar: string; en: string };
  shortName?: { ar: string; en: string };
  tagline: { ar: string; en: string };
  category: { ar: string; en: string };
  targetAudience: { ar: string; en: string };
  problem: { ar: string; en: string };
  solutionSummary: { ar: string; en: string };
  deliveryDays: { ar: string; en: string };
  deliveryTimelineBadge: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  businessImpact: { ar: string; en: string };
  packages?: PackageTier[];
  iconName: string;
  badge: { ar: string; en: string };
  demoAvailable: boolean;
  demoUrl?: string;
  demoLabel?: { ar: string; en: string };
}

export interface ProductRole {
  title: { ar: string; en: string };
  badge: { ar: string; en: string };
  description: { ar: string; en: string };
  capabilities: { ar: string[]; en: string[] };
}

export interface ProductPricingTier {
  name: { ar: string; en: string };
  priceBadge: { ar: string; en: string };
  tagline: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  idealFor: { ar: string; en: string };
  isPopular?: boolean;
}

export interface ProductFaq {
  question: { ar: string; en: string };
  answer: { ar: string; en: string };
}

export interface ProductScreenshot {
  /** Path under /public. */
  src: string;
  /** The page that was captured, shown in the frame's address bar. */
  url: string;
  alt: { ar: string; en: string };
  /** ISO date of the capture. */
  capturedAt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: { ar: string; en: string };
  tagline: { ar: string; en: string };
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  status: ProductStatus;
  category: { ar: string; en: string };
  /** Closing call-to-action, written for this product's buyer. */
  cta: {
    heading: { ar: string; en: string };
    body: { ar: string; en: string };
  };
  /** Heading for the role matrix, when the product has one. */
  rolesHeading?: {
    title: { ar: string; en: string };
    intro: { ar: string; en: string };
  };
  targetAudience?: { ar: string; en: string };
  problemSolved?: { ar: string; en: string };
  businessValue?: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  targetIndustries: { ar: string[]; en: string[] };
  /**
   * Capability highlights shown beside the product.
   *
   * `value` is localized like every other user-facing string: it previously
   * held a single Arabic phrase that was rendered unchanged on the English
   * pages. It describes a capability, not a measured outcome — Novixa
   * publishes no client results, so an unsupported figure here would be a
   * fabricated claim.
   */
  metrics?: { label: { ar: string; en: string }; value: { ar: string; en: string } }[];
  deploymentOptions?: { ar: string[]; en: string[] };
  customizationOptions?: { ar: string[]; en: string[] };
  supportIncluded?: { ar: string[]; en: string[] };
  demoUrl?: string;
  demoLabel?: { ar: string; en: string };
  demoLinks?: { label: { ar: string; en: string }; url: string }[];
  /**
   * Real captures of the product's public demo, made by
   * scripts/capture-product-screenshots.mjs. Only a product someone can open
   * today gets one; the others render an honest "no screenshot" panel rather
   * than a stock photo or an invented dashboard.
   */
  screenshots?: ProductScreenshot[];
  roles?: ProductRole[];
  pricingTiers?: ProductPricingTier[];
  saasTiers?: ProductPricingTier[];
  transparencyPrinciples?: {
    title: { ar: string; en: string };
    points: { ar: string[]; en: string[] };
  };
  faqs?: ProductFaq[];
  accentColor: string;
  iconName: string;
}

export interface SolutionCategory {
  id: string;
  slug: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  description: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  businessImpact: { ar: string; en: string };
  iconName: string;
  badge: { ar: string; en: string };
}

export interface Industry {
  id: string;
  slug: string;
  name: { ar: string; en: string };
  description: { ar: string; en: string };
  challenges: { ar: string[]; en: string[] };
  solutions: { ar: string[]; en: string[] };
  productModules: { ar: string[]; en: string[] };
  iconName: string;
  /**
   * What an engagement in this sector is measured by — the metric and how it
   * is taken. Deliberately not a result: Novixa publishes no measured client
   * outcomes, and this card once read "achieved domain metrics" over invented
   * percentages.
   */
  measuredBy: { label: { ar: string; en: string }; value: { ar: string; en: string } }[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  client: string;
  title: { ar: string; en: string };
  industry: { ar: string; en: string };
  location: { ar: string; en: string };
  caseStudyType: 'Client Project' | 'Internal Product' | 'Prototype' | 'Concept' | 'Product Demonstration';
  caseStudyTypeLabel: { ar: string; en: string };
  challenge: { ar: string; en: string };
  strategy: { ar: string; en: string };
  solution: { ar: string; en: string };
  features: { ar: string[]; en: string[] };
  technologies: string[];
  metrics: { label: { ar: string; en: string }; value: string }[];
  heroImageTag: string;
  quote?: {
    text: { ar: string; en: string };
    author: string;
    role: { ar: string; en: string };
  };
}

export interface DeployedPlatform {
  id: string;
  name: { ar: string; en: string };
  category: { ar: string; en: string };
  kind: { ar: string; en: string };
  summary: { ar: string; en: string };
  stack: string[];
  url: string;
  urlEn?: string;
  repoUrl?: string;
}

export interface ProcessStep {
  number: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  description: { ar: string; en: string };
  deliverable: { ar: string; en: string };
  customerBenefit: { ar: string; en: string };
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: { ar: string; en: string };
  category: { ar: string; en: string };
  readTime: { ar: string; en: string };
  date: string;
  excerpt: { ar: string; en: string };
  content: { ar: string[]; en: string[] };
  author: {
    name: { ar: string; en: string };
    role: { ar: string; en: string };
  };
}

export interface ProjectDiscoveryData {
  projectType: string;
  industry: string;
  problem: string;
  existingSystem: string;
  name: string;
  company: string;
  businessType?: string;
  email: string;
  phone: string;
  budgetRange: string;
  timeline: string;
  details: string;
}

export type ViewType = 
  | 'home'
  | 'services'
  | 'solutions'
  | 'industries'
  | 'products'
  | 'work'
  | 'case-study-detail'
  | 'about'
  | 'insights'
  | 'insight-detail'
  | 'start'
  | 'contact';
