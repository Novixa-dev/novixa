'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../ui/Reveal';

/**
 * The homepage's "operational transformation" video.
 *
 * What changed on 2026-11-06, and why:
 *
 * - The copy called the clip a video simulation of Novixa's unified system
 *   that processes operations in under a second with no human involved. The
 *   clip was stock footage hot-linked from a stock-video CDN. It is now
 *   labelled as illustrative and the speed claim is gone (AGENTS.md: never
 *   fabricate; `tests/claims-integrity.test.ts` now fails on both phrasings).
 * - `src` on the <video> element overrides its <source> children, so the local
 *   copy listed as a "fallback" was never used and every visitor fetched a
 *   third-party file. It now plays only the self-hosted copy.
 * - It used `preload="auto"` and started playing on mount, far below the fold.
 *   It now loads metadata only and plays while on screen.
 * - Looping motion longer than five seconds needs a way to pause it (WCAG
 *   2.2.2). Clicking the video was the only control, and only for a mouse. A
 *   real button now does it, and reduced-motion users never get autoplay.
 */
export const ProblemTransformation: React.FC = () => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Set once the visitor pauses: scrolling back into view must not override it.
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      pausedByUser.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByUser.current) {
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => {});
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  };

  const ToggleIcon = isPlaying ? Pause : Play;

  return (
    <section className="py-20 lg:py-28 bg-white border-y border-slate-200/80 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 architectural-grid opacity-10 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal direction="up" className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <h2 className="text-2xl sm:text-4xl lg:text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-snug">
            {t('تحول نموذج العمل والعمليات البرمجية', 'Operational Transformation & Unified Systems')}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-arabic max-w-2xl mx-auto">
            {t(
              'الاعتماد على الواتساب والإكسل والبرامج المعزولة يلتهم وقت فريقك ويشتت عملياتك. نبني منظومة واحدة تجمع المبيعات والمخزون والعملاء والتقارير، فتنتقل البيانات بين الأقسام تلقائياً بدل نسخها يدوياً.',
              'Relying on fragmented chats, manual spreadsheets, and disconnected tools drains your team\'s focus. We build one system that ties sales, inventory, customers and reporting together, so data moves between departments automatically instead of being re-typed by hand.'
            )}
          </p>
        </Reveal>

        {/* Video Player */}
        <Reveal direction="scale" delay={0.1} className="max-w-5xl mx-auto">
          <figure className="relative rounded-3xl overflow-hidden border border-slate-800/80 bg-[#060D1A] shadow-2xl transition-all duration-300 hover:shadow-cyan-500/10 hover:border-slate-700">
            <video
              ref={videoRef}
              poster="/videos/unified-engine-poster.jpg"
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-auto aspect-video object-cover"
            >
              <source src="/videos/unified-engine.mp4" type="video/mp4" />
            </video>

            <button
              type="button"
              onClick={togglePlay}
              className="absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-full bg-slate-950/80 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[44px]"
            >
              <ToggleIcon className="w-4 h-4" aria-hidden="true" />
              <span>{isPlaying ? t('إيقاف المقطع مؤقتاً', 'Pause video') : t('تشغيل المقطع', 'Play video')}</span>
            </button>

            <figcaption className="absolute top-4 start-4 rounded-full bg-slate-950/80 border border-white/15 px-3 py-1 text-[11px] font-medium text-slate-200">
              {t('مشاهد توضيحية', 'Illustrative footage')}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
};
