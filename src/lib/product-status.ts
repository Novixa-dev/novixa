import type { Product, ProductStatus } from '@/types';

type Localized = { ar: string; en: string };

interface StatusMeta {
  /** Short badge text — footer, cards. */
  badge: Localized;
  /** Longer label — detail-page eyebrow. */
  label: Localized;
  /** Tailwind classes for a badge on a dark surface. */
  darkBadgeClass: string;
  /** Tailwind classes for a badge on a light surface. */
  lightBadgeClass: string;
  /** Primary action when the product has no public demo URL. */
  requestCta: Localized;
}

/**
 * The single source of product status wording. Anything that shows a
 * product's readiness reads it from here, by `product.status`.
 */
export const PRODUCT_STATUS_META: Record<ProductStatus, StatusMeta> = {
  AVAILABLE: {
    badge: { ar: 'متاح · ديمو حي', en: 'Available · Live demo' },
    label: {
      ar: 'متاح للطلب — مع نسخة تجريبية عامة',
      en: 'Available to order — public demo online',
    },
    darkBadgeClass: 'bg-teal-950 text-teal-300 border-teal-800',
    lightBadgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    requestCta: { ar: 'اطلب عرضاً مخصصاً', en: 'Request a tailored demo' },
  },
  FREE: {
    badge: { ar: 'مجاني · متاح الآن', en: 'Free · Available now' },
    label: { ar: 'أداة مجانية متاحة للجميع', en: 'Free tool, open to everyone' },
    darkBadgeClass: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    lightBadgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    requestCta: { ar: 'جرّب الأداة', en: 'Try the tool' },
  },
  GUIDED_DEMO: {
    badge: { ar: 'عرض موجّه', en: 'Guided demo' },
    label: {
      ar: 'يُعرض في جلسة موجّهة عند الطلب — لا نسخة عامة بعد',
      en: 'Shown in a guided session on request — no public demo yet',
    },
    darkBadgeClass: 'bg-sky-950 text-sky-300 border-sky-800',
    lightBadgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    requestCta: { ar: 'احجز عرضاً موجّهاً', en: 'Book a guided demo' },
  },
  CONCEPT: {
    badge: { ar: 'مفهوم', en: 'Concept' },
    label: {
      ar: 'مفهوم قيد الاكتشاف — لا يوجد إصدار عامل بعد',
      en: 'Concept in discovery — no working release yet',
    },
    darkBadgeClass: 'bg-slate-800 text-slate-300 border-slate-700',
    lightBadgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    requestCta: { ar: 'سجّل اهتمامك', en: 'Register your interest' },
  },
};

export function statusMeta(product: Pick<Product, 'status'>): StatusMeta {
  return PRODUCT_STATUS_META[product.status];
}

/** A product with a working build someone can open today. */
export function hasPublicBuild(product: Pick<Product, 'status' | 'demoUrl'>): boolean {
  return (
    (product.status === 'AVAILABLE' || product.status === 'FREE') &&
    !!product.demoUrl &&
    product.demoUrl.startsWith('http')
  );
}
