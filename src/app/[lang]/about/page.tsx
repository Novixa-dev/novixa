import React from 'react';
import { constructMetadata, generateBreadcrumbJsonLd, generateAboutPageJsonLd } from '@/lib/metadata';
import { AboutView } from '@/components/views/AboutView';
import { Language } from '@/types';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  return constructMetadata({
    title: isAr ? 'عن الشركة والفلسفة الهندسية' : 'About Us & Engineering Philosophy',
    description: isAr
      ? 'تعرف على شركة نوڤيكسا لهندسة البرمجيات، فريق قيادة المنتجات، والقيم الهندسية القائمة على الدقة، الشفافية، والاستقرار.'
      : 'Learn about Novixa, our engineering philosophy, product leadership, and commitment to high-performance enterprise systems.',
    lang,
    path: 'about',
  });
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  const aboutPageJsonLd = generateAboutPageJsonLd(lang);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: isAr ? 'الرئيسية' : 'Home', url: `/${lang}` },
    { name: isAr ? 'عن نوڤيكسا' : 'About Us', url: `/${lang}/about` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AboutView lang={lang} />
    </>
  );
}
