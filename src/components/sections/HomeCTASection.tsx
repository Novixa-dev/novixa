import React from 'react';
import Link from 'next/link';
import { createTranslator } from '@/lib/i18n';
import type { Language } from '@/types';
import { ArrowLeft, ArrowRight, LayoutGrid, Clock, ShieldCheck, MessageSquare } from 'lucide-react';

export const HomeCTASection = ({ lang }: { lang: Language }) => {
  const { language, isRtl, t } = createTranslator(lang);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="py-20 lg:py-28 bg-[#020617] relative overflow-hidden border-t border-slate-800">
      {/* Background Accent Glow & Grid */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-2xl p-8 sm:p-12 border border-slate-800 bg-slate-900/95 text-center space-y-7 shadow-2xl relative">
          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-normal lg:tracking-tight leading-snug max-w-3xl mx-auto">
            {t('جاهز لبناء نظامك البرمجي أو إطلاق حلك الجاهز؟', 'Ready to engineer your custom software or launch a ready solution?')}
          </h2>

          {/* Description */}
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-arabic">
            {t(
              'تحدث مباشرة مع فريقنا الهندسي عن متطلبات مشروعك وتحدياته التشغيلية، لنختار معاً بين البناء المخصص أو تهيئة حل جاهز.',
              'Talk directly with our engineering team about your project and its operational challenges, and choose together between a custom build and configuring a ready solution.'
            )}
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href={`/${language}/contact`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm sm:text-base font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-950/50 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t('ابدأ مشروعك الهندسي الآن', 'Start Your Engineering Project')}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href={`/${language}/solutions`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-slate-900/90 hover:bg-slate-800/90 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-[#38BDF8] text-sm sm:text-base font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-[#38BDF8]" />
              <span className="text-[#38BDF8]">{t('استكشف كتالوج الحلول الجاهزة', 'Explore Ready Solutions')}</span>
            </Link>
          </div>

          {/* Trust Guarantee Indicators */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-arabic text-slate-300">
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>{t('رد وتقييم هندسي خلال 24 ساعة', 'Direct triage within 24h')}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('اتفاقية سرية بيانات كاملة (NDA)', 'Full Mutual NDA Available')}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>{t('نقاش مباشر مع مهندسين كبار', 'Direct talk with Senior Engineers')}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

