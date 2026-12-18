import React from 'react';
import { constructMetadata, generateOrganizationJsonLd, generateWebSiteJsonLd } from '@/lib/metadata';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesStrip } from '@/components/sections/ServicesStrip';
import { HomeAboutSection } from '@/components/sections/HomeAboutSection';
import { servicesCatalog } from '@/lib/content';
import { ServicesSummarySection } from '@/components/sections/ServicesSummarySection';
import { ReadySolutionsSection } from '@/components/sections/ReadySolutionsSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { DeploymentHostingSection } from '@/components/sections/DeploymentHostingSection';
import { HomeCTASection } from '@/components/sections/HomeCTASection';
import { Language } from '@/types';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  return constructMetadata({
    title: {
      absolute: isAr
        ? 'نوڤيكسا — هندسة البرمجيات، الحلول الجاهزة، والنشر السحابي المدار'
        : 'Novixa — Software Engineering, Productized Solutions & Managed Hosting',
    },
    description: isAr
      ? 'أنظمة وبرمجيات مخصصة وحلول جاهزة مع نشر واستضافة مدارة للأعمال في اليمن والخليج.'
      : 'Custom business software, ready solutions, and managed deployment for businesses in Yemen and the GCC.',
    lang,
    path: '',
  });
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const organizationJsonLd = generateOrganizationJsonLd(lang);
  const websiteJsonLd = generateWebSiteJsonLd(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      
      {/* 1. Hero & Services Strip: Unified 100vh First Viewport (Above the Fold) */}
      <div className="relative min-h-screen lg:h-[100dvh] flex flex-col justify-between">
        <HeroSection servicesCount={servicesCatalog.length} />
        <ServicesStrip />
      </div>

      {/* 2. About Section: Who Novixa is + Workspace Visual */}
      <HomeAboutSection />

      {/* 3. Proprietary Products: Transparent Status Badges (Aqar, Restaurant, Booking, Muhajim) */}
      <div className="defer-offscreen">
        <ProductsSection lang={lang} />
      </div>

      {/* 4. Core Services: Engineering & Operations Services */}
      <div className="defer-offscreen">
        <ServicesSummarySection />
      </div>

      {/* 5. Ready Solutions — each card states whether it has a live demo or is built on request */}
      <div className="defer-offscreen">
        <ReadySolutionsSection lang={lang} />
      </div>

      {/* 6. Selected Work: Honestly Labeled Demonstrations & Prototypes */}
      <div className="defer-offscreen">
        <CaseStudiesSection lang={lang} />
      </div>

      {/* 7. Engagement Process: 6-Stage Transparent Lifecycle */}
      <div className="defer-offscreen">
        <ProcessSection />
      </div>

      {/* 8. Deployment & Hosting: Infrastructure & Operations */}
      <div className="defer-offscreen">
        <DeploymentHostingSection lang={lang} />
      </div>

      {/* 9. Direct Call to Action */}
      <div className="defer-offscreen">
        <HomeCTASection lang={lang} />
      </div>

    </>
  );
}
