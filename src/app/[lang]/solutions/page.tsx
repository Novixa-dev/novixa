import React from 'react';
import { constructMetadata, generateBreadcrumbJsonLd, generateItemListJsonLd } from '@/lib/metadata';
import { readySolutionsCatalog } from '@/lib/content';
import { SolutionsView } from '@/components/views/SolutionsView';
import { Language } from '@/types';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  return constructMetadata({
    title: isAr
      ? 'الحلول البرمجية الجاهزة للتخصيص والسريعة الإطلاق'
      : 'Turnkey Productized Business Software Solutions',
    description: isAr
      ? 'حلول برمجية للمطاعم والحجوزات والعقارات والمخازن والعيادات تُهيّأ بهويتك: بعضها بنسخة تجريبية حية، وبعضها يُبنى عند الطلب.'
      : 'Business software for restaurants, bookings, real estate, inventory and clinics, configured under your brand — some with a live demo, others built on request.',
    lang,
    path: 'solutions',
  });
}

export default async function SolutionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { lang: paramLang } = await params;
  const { q } = await searchParams;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  const itemListJsonLd = generateItemListJsonLd(
    readySolutionsCatalog.map((s) => ({
      name: s.name[isAr ? 'ar' : 'en'],
      url: `/${lang}/solutions/${s.slug}`,
    })),
    isAr ? 'الحلول البرمجية الجاهزة' : 'Turnkey Business Software Solutions'
  );

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: isAr ? 'الرئيسية' : 'Home', url: `/${lang}` },
    { name: isAr ? 'الحلول الجاهزة' : 'Solutions', url: `/${lang}/solutions` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SolutionsView initialQuery={q ?? ''} />
    </>
  );
}
