import React from 'react';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandMenu } from '@/components/common/CommandMenu';
import { NavigationProgress } from '@/components/common/NavigationProgress';
import { BackToTop } from '@/components/common/BackToTop';
import { WebVitals } from '@/components/common/WebVitals';
import { Language } from '@/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  return {
    title: {
      template: isAr ? '%s | نوڤيكسا' : '%s | Novixa',
      default: isAr
        ? 'نوڤيكسا — هندسة البرمجيات، الحلول الجاهزة، والنشر السحابي المدار'
        : 'Novixa — Software Engineering, Productized Solutions & Managed Hosting',
    },
  };
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: paramLang } = await params;
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageProvider initialLang={lang}>
      <div className={`min-h-screen flex flex-col font-arabic ${lang === 'en' ? 'font-latin' : ''}`} dir={dir}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-xl focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white text-xs font-semibold"
        >
          {lang === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
        </a>
        <WebVitals />
        <NavigationProgress />
        <Navbar />
        <CommandMenu />
        <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </div>
    </LanguageProvider>
  );
}
