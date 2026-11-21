import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import type { Language, Product, ProductScreenshot } from '@/types';
import { statusMeta } from '@/lib/product-status';

type Variant = 'hero' | 'card' | 'thumb';

const SIZES: Record<Variant, string> = {
  hero: '(max-width: 1200px) 100vw, 1200px',
  card: '(max-width: 1024px) 100vw, 55vw',
  thumb: '(max-width: 1024px) 100vw, 30vw',
};

function hostOf(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
}

/**
 * A product's picture, honestly.
 *
 * With a real capture of its public demo: the capture inside a browser frame
 * whose address bar shows the page it came from, and a caption saying the
 * data is synthetic. Without one: a plain panel that says there is nothing
 * public to show yet — never a stock photo or an invented dashboard standing
 * in for a product (both were here until 2026-11).
 */
export function ProductVisual({
  product,
  lang,
  variant,
  screenshot = product.screenshots?.[0],
  priority = false,
}: {
  product: Product;
  lang: Language;
  variant: Variant;
  screenshot?: ProductScreenshot;
  priority?: boolean;
}) {
  const isAr = lang === 'ar';
  const l = isAr ? 'ar' : 'en';

  if (!screenshot) {
    const meta = statusMeta(product);
    return (
      <div
        className={`relative w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center gap-3 p-6 text-center ${
          variant === 'hero' ? 'py-10' : 'aspect-[16/10]'
        }`}
      >
        <ImageOff className="w-7 h-7 text-slate-400" aria-hidden="true" />
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${meta.lightBadgeClass}`}
        >
          {meta.badge[l]}
        </span>
        <p className="text-sm text-slate-700 font-arabic leading-relaxed max-w-sm">
          {product.status === 'CONCEPT'
            ? isAr
              ? 'لا توجد واجهة لعرضها: هذا مفهوم لم يُبنَ بعد.'
              : 'No interface to show: this concept has not been built yet.'
            : isAr
              ? 'لا نسخة عامة لنلتقط منها صورة؛ نعرض النظام في جلسة موجّهة.'
              : 'There is no public instance to capture; we show the system in a guided session.'}
        </p>
      </div>
    );
  }

  return (
    <figure className="w-full">
      <div className="rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-lg">
        {/* Browser chrome: the address is the real page that was captured. */}
        <div
          className="flex items-center gap-2 px-3 py-2 bg-slate-100 border-b border-slate-200"
          dir="ltr"
        >
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </span>
          <span className="flex-1 truncate text-[11px] font-mono text-slate-600 bg-white rounded-md px-2 py-0.5 border border-slate-200">
            {hostOf(screenshot.url)}
          </span>
        </div>
        <div className="relative w-full aspect-[16/10] bg-slate-100">
          <Image
            src={screenshot.src}
            alt={screenshot.alt[l]}
            fill
            priority={priority}
            sizes={SIZES[variant]}
            className="object-cover object-top"
          />
        </div>
      </div>
      {variant !== 'thumb' && (
        <figcaption className="mt-2 text-[11px] text-slate-600 font-arabic leading-relaxed">
          {isAr
            ? `لقطة حقيقية من النسخة التجريبية العامة (${screenshot.capturedAt}) — البيانات الظاهرة وهمية.`
            : `Real screenshot of the public demo (${screenshot.capturedAt}) — the data shown is synthetic.`}
        </figcaption>
      )}
    </figure>
  );
}
