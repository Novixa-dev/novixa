import React from 'react';
import { constructMetadata, generateBreadcrumbJsonLd, generateItemListJsonLd } from '@/lib/metadata';
import { servicesCatalog } from '@/lib/content';
import { ServicesView } from '@/components/views/ServicesView';
import { Language } from '@/types';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  return constructMetadata({
    title: isAr
      ? 'خدمات هندسة البرمجيات والتشغيل السحابي'
      : 'Software Engineering & Cloud Operations Services',
    description: isAr
      ? 'استكشف خدمات نوڤيكسا الـ 8: تطوير البرمجيات المخصصة، حلول الأعمال، تطوير المنتجات، تحديث الأنظمة، النشر السحابي، الاستضافة المدارة، الصيانة، وأتمتة مسارات العمل وتكامل الأنظمة.'
      : 'Explore Novixa 8 core engineering services: custom software development, turnkey business solutions, legacy modernization, cloud deployment, managed hosting, SLA maintenance, and workflow automation.',
    lang,
    path: 'services',
  });
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  const itemListJsonLd = generateItemListJsonLd(
    servicesCatalog.map((s) => ({
      name: s.title[isAr ? 'ar' : 'en'],
      url: `/${lang}/services/${s.slug}`,
    })),
    isAr ? 'خدمات هندسة البرمجيات' : 'Software Engineering Services'
  );

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: isAr ? 'الرئيسية' : 'Home', url: `/${lang}` },
    { name: isAr ? 'الخدمات الهندسية' : 'Services', url: `/${lang}/services` },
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
      <ServicesView />
    </>
  );
}
