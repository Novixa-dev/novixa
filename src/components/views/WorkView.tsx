import React from 'react';
import { createTranslator } from '@/lib/i18n';
import type { Language } from '@/types';
import { DEPLOYED_PLATFORMS } from '@/content/data';
import { ArrowUpRight, Globe, Code2 } from 'lucide-react';
import { CaseStudiesSection } from '../sections/CaseStudiesSection';

export const WorkView = ({ lang }: { lang: Language }) => {
  const { isRtl, t } = createTranslator(lang);

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F8FAFC] min-h-screen relative overflow-hidden">
      {/* Background Subtle Ambient Lighting & Grid */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 architectural-grid opacity-10 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 mb-12">
        <div className="space-y-4 text-right rtl:text-right ltr:text-left max-w-3xl">
          <h1 className="text-2xl sm:text-4xl lg:text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-snug">
            {t('كيف نحول مشكلة تشغيلية إلى نظام.', 'How an operational problem becomes a system.')}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-arabic">
            {t(
              'نعرض هنا مسارين بوضوح تام: منصات حية منشورة بالفعل على نطاق novixa.dev ومستودعاتها الموثقة، إلى جانب سيناريوهات معمارية توضيحية مصنّفة بدقة (عرض توضيحي، معمارية مفاهيمية، أو نموذج هندسي أولي).',
              'Here we present two tracks with full transparency: live platforms already deployed under novixa.dev with documented repositories, alongside clearly labeled illustrative scenarios (Product Demonstration, Concept Architecture, or Engineering Prototype).'
            )}
          </p>
        </div>
      </div>

      {/* Verified Live Platforms Engineered by Novixa */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 space-y-6 text-right rtl:text-right ltr:text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-800 uppercase tracking-wider font-semibold">
              <Globe className="w-3.5 h-3.5 text-cyan-600" />
              <span>{t('منصات منشورة وحية', 'Verified Live Platforms')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 leading-snug">
              {t('منصات وأنظمة هندستها نوڤيكسا وتعمل على الويب', 'Live Web Platforms Engineered by Novixa')}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-600">
            {t('روابط مباشرة قابلة للمعاينة اليوم', 'Direct inspectable URLs')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEPLOYED_PLATFORMS.map((platform) => {
            const href = !isRtl && platform.urlEn ? platform.urlEn : platform.url;
            const host = href.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
            return (
              <div
                key={platform.id}
                className="rounded-2xl p-6 sm:p-7 border border-slate-200/90 bg-white shadow-[0_4px_25px_-4px_rgba(15,23,42,0.05)] hover:border-cyan-400 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-[11px] font-semibold text-cyan-800 font-arabic">
                      {platform.category[isRtl ? 'ar' : 'en']}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700 font-arabic">
                      {platform.kind[isRtl ? 'ar' : 'en']}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold font-display text-slate-900 leading-snug">
                    {platform.name[isRtl ? 'ar' : 'en']}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 font-arabic leading-relaxed">
                    {platform.summary[isRtl ? 'ar' : 'en']}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {platform.stack.map((tech) => (
                      <span
                        key={tech}
                        translate="no"
                        className="text-[10px] font-mono text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors"
                  >
                    <span translate="no" className="font-mono">{host}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {platform.repoUrl && (
                    <a
                      href={platform.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{t('المستودع على GitHub', 'GitHub Repo')}</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CaseStudiesSection lang={lang} showHeader={false} />
    </div>
  );
};
