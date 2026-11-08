import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductBySlug, productsCatalog } from '@/lib/content';
import {
  constructMetadata,
  generateProductJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
} from '@/lib/metadata';
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Shield,
  Server,
  Wrench,
  ArrowUpRight,
  Users,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Layers,
  Check,
  Zap,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Language } from '@/types';

export function generateStaticParams() {
  const languages = ['ar', 'en'];
  const params: { lang: string; slug: string }[] = [];

  for (const lang of languages) {
    for (const prod of productsCatalog) {
      params.push({ lang, slug: prod.id });
      if (prod.slug && prod.slug !== prod.id) {
        params.push({ lang, slug: prod.slug });
      }
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: paramLang, slug } = await params;
  const product = getProductBySlug(slug);
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';

  if (!product) {
    return constructMetadata({
      title: 'Product Not Found',
      description: '',
      lang,
      path: `products/${slug}`,
    });
  }

  const name = product.name[isAr ? 'ar' : 'en'];
  const desc = product.description[isAr ? 'ar' : 'en'];

  return constructMetadata({
    title: `${name} — ${isAr ? product.tagline.ar : product.tagline.en}`,
    eyebrow: product.statusLabel[isAr ? 'ar' : 'en'],
    description: desc,
    lang,
    path: `products/${slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: paramLang, slug } = await params;
  const product = getProductBySlug(slug);
  const lang: Language = paramLang === 'en' ? 'en' : 'ar';
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  if (!product) {
    notFound();
  }

  const productJsonLd = generateProductJsonLd({
    name: product.name[isAr ? 'ar' : 'en'],
    description: product.description[isAr ? 'ar' : 'en'],
    category: product.category[isAr ? 'ar' : 'en'],
    url: `/${lang}/products/${product.id}`,
    featureList: product.features[isAr ? 'ar' : 'en'],
    screenshot: `/images/products/${product.id}-preview.jpg`,
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: isAr ? 'الرئيسية' : 'Home', url: `/${lang}` },
    { name: isAr ? 'المنتجات الرقمية' : 'Products', url: `/${lang}/products` },
    { name: product.name[isAr ? 'ar' : 'en'], url: `/${lang}/products/${product.id}` },
  ]);

  const faqJsonLd =
    product.faqs && product.faqs.length > 0
      ? generateFaqJsonLd(
          product.faqs.map((f) => ({
            question: f.question[isAr ? 'ar' : 'en'],
            answer: f.answer[isAr ? 'ar' : 'en'],
          }))
        )
      : null;

  const whatsappHref = isAr
    ? `https://wa.me/967781552399?text=${encodeURIComponent(`مرحباً نوڤيكسا، أود الاستفسار عن تفاصيل وحزم نشر منتج: ${product.name.ar}`)}`
    : `https://wa.me/967781552399?text=${encodeURIComponent(`Hello Novixa, I would like to inquire about ${product.name.en} deployment packages.`)}`;

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F8FAFC] min-h-screen relative overflow-hidden">
      {/* Background Subtle Ambient Lighting & Grid */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 architectural-grid opacity-10 pointer-events-none -z-10" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-right rtl:text-right ltr:text-left">
        {/* Breadcrumb Navigation */}
        <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
          <ol className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <li>
              <Link href={`/${lang}`} className="hover:text-slate-900 transition-colors">
                {isAr ? 'الرئيسية' : 'Home'}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/${lang}/products`} className="hover:text-slate-900 transition-colors">
                {isAr ? 'المنتجات' : 'Products'}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="text-cyan-800 font-semibold" aria-current="page">
                {product.name[isAr ? 'ar' : 'en']}
              </span>
            </li>
          </ol>
        </nav>

        {/* Product Hero Card */}
        <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 bg-white shadow-[0_4px_25px_-4px_rgba(15,23,42,0.05)] space-y-8">
          {/* Top Metadata & CTAs */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-slate-100 pb-8">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-semibold text-cyan-800 font-arabic">
                  {product.category[isAr ? 'ar' : 'en']}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700">
                  {product.statusLabel[isAr ? 'ar' : 'en']}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-slate-900 tracking-tight leading-snug">
                {product.name[isAr ? 'ar' : 'en']}
              </h1>
              <p className="text-sm sm:text-base text-cyan-700 font-arabic font-medium leading-relaxed">
                {product.tagline[isAr ? 'ar' : 'en']}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {product.demoUrl && product.demoUrl.startsWith('http') ? (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#38BDF8] hover:bg-[#0EA5E9] active:bg-[#0284C7] text-slate-950 font-bold text-xs sm:text-sm shadow-md shadow-[#38BDF8]/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {product.demoLabel
                      ? product.demoLabel[isAr ? 'ar' : 'en']
                      : isAr
                      ? 'تجربة المنصة مباشرة'
                      : 'Launch Live App'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  href={`/${lang}/contact?product=${product.id}`}
                  className="px-6 py-3.5 rounded-xl bg-[#38BDF8] hover:bg-[#0EA5E9] active:bg-[#0284C7] text-slate-950 font-bold text-xs sm:text-sm shadow-md shadow-[#38BDF8]/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? 'طلب عرض تجريبي واستشارة' : 'Request Product Demo'}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              )}

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl border border-emerald-300 bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-950 font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? 'استشارة واتساب مباشرة' : 'WhatsApp Consultation'}</span>
              </a>
            </div>
          </div>

          {/* Product Showcase Visual */}
          <div className="relative rounded-2xl overflow-hidden aspect-[21/9] sm:aspect-[2.4/1] border border-slate-200 shadow-lg bg-slate-950">
            <Image
              src={`/images/products/${product.id}-preview.jpg`}
              alt={product.name[isAr ? 'ar' : 'en']}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3 text-white">
              <div className="space-y-0.5">
                <span className="text-xs text-cyan-300 font-mono font-medium block">
                  {isAr ? 'بيئة تشغيلية حقيقية' : 'Live Interactive Environment'}
                </span>
                <p className="text-sm sm:text-base font-bold font-display">
                  {product.name[isAr ? 'ar' : 'en']}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-emerald-300">
                  {isAr ? 'الخوادم مستقرة 200 OK' : 'Cloud Status 200 OK'}
                </span>
              </div>
            </div>
          </div>

          {/* Description & Overview */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900">
              {isAr ? 'نظرة عامة على المنظومة' : 'Platform Architectural Overview'}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-arabic">
              {product.description[isAr ? 'ar' : 'en']}
            </p>
          </div>

          {/* Problem Solved & Business Value */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-arabic text-xs sm:text-sm">
            <div className="p-6 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-rose-700 font-bold text-sm">
                <Shield className="w-4 h-4 text-rose-600" />
                <span>{isAr ? 'المشكلة التشغيلية المعالجة:' : 'Operational Problem Solved:'}</span>
              </div>
              <p className="text-slate-700 leading-relaxed text-sm">
                {product.problemSolved
                  ? product.problemSolved[isAr ? 'ar' : 'en']
                  : product.description[isAr ? 'ar' : 'en']}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-cyan-800 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span>{isAr ? 'الأثر التجاري والقيمة المضافة:' : 'Business Value & Impact:'}</span>
              </div>
              <p className="text-slate-700 leading-relaxed text-sm">
                {product.businessValue
                  ? product.businessValue[isAr ? 'ar' : 'en']
                  : product.metrics?.[0]
                  ? product.metrics[0].value[isAr ? 'ar' : 'en']
                  : ''}
              </p>
            </div>
          </div>

          {/* Live Interactive Demos Section */}
          {product.demoLinks && product.demoLinks.length > 0 && (
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    {isAr
                      ? 'البوابات والنسخ الحية المتاحة للتجربة الفورية'
                      : 'Live Interactive Prototypes & Subdomain Portals'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-arabic">
                  {isAr
                    ? 'يمكنك فحص الأنظمة الحية وتجربة تدفقات العمل لكل بوابة مباشرة عبر الروابط الرسمية:'
                    : 'Test end-to-end workflows and portal interfaces directly across our official subdomains:'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {product.demoLinks.map((demo, idx) => {
                  const hostname = demo.url.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
                  return (
                    <a
                      key={idx}
                      href={demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-[#38BDF8] hover:shadow-lg transition-all flex flex-col justify-between space-y-4 cursor-pointer"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-cyan-800 font-semibold">
                            {hostname}
                          </span>
                          <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            {isAr ? 'نشط 200 OK' : 'Active'}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 font-arabic transition-colors leading-snug">
                          {isAr ? demo.label.ar : demo.label.en}
                        </h3>
                      </div>

                      <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#0284C7] group-hover:text-[#0369A1]">
                        <span>{isAr ? 'فتح البوابة الحية' : 'Launch Portal'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7 Roles Architecture Matrix (If available) */}
          {product.roles && product.roles.length > 0 && (
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    {isAr
                      ? 'مصفوفة الأدوار والصلاحيات المخصصة (7 بوابات تشغيلية)'
                      : 'Role-Based Portals & Access Control Matrix (7 Portals)'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-arabic">
                  {isAr
                    ? 'صممت المنظومة لتخدم كامل سلسلة القيمة العقارية عبر واجهات مستقلة وصلاحيات أمان صارمة:'
                    : 'Engineered to empower the entire real estate value chain with dedicated user portals and granular RBAC:'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {product.roles.map((r, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold flex items-center justify-center font-mono">
                          0{idx + 1}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          {r.title.en}
                        </span>
                      </div>
                      <h3 className="text-base font-bold font-display text-slate-900">
                        {isAr ? r.title.ar : r.title.en}
                      </h3>
                      <p className="text-xs text-slate-600 font-arabic leading-relaxed">
                        {isAr ? r.description.ar : r.description.en}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200 space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-800 font-arabic block">
                        {isAr ? 'أبرز الصلاحيات والمهام:' : 'Key Capabilities:'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-600 font-arabic">
                        {(isAr ? r.capabilities.ar : r.capabilities.en).map((cap, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-tight">{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Functional Modules & Target Verticals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-700" />
                <h2 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider">
                  {isAr ? 'الميزات والقدرات الهندسية للمنظومة:' : 'Platform Capabilities & Modules:'}
                </h2>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-arabic">
                {product.features[isAr ? 'ar' : 'en'].map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="space-y-2.5">
                <h2 className="text-xs font-bold text-slate-900 font-display uppercase tracking-wider">
                  {isAr ? 'القطاعات والأنشطة المستهدفة:' : 'Target Verticals & Segments:'}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {product.targetIndustries[isAr ? 'ar' : 'en'].map((ind, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-arabic shadow-xs"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {product.metrics && product.metrics.length > 0 && (
                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <span className="text-[10px] text-slate-500 font-mono uppercase font-semibold block">
                    {isAr ? 'مؤشرات القدرات التشغيلية:' : 'Operational highlights:'}
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {product.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs"
                      >
                        <span className="text-xs text-slate-600 font-arabic">
                          {metric.label[isAr ? 'ar' : 'en']}
                        </span>
                        <span className="text-sm font-bold text-cyan-700 font-display">
                          {metric.value[isAr ? 'ar' : 'en']}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Transparent Pricing & Delivery Packages (If available) */}
          {product.pricingTiers && product.pricingTiers.length > 0 && (
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    {isAr
                      ? 'حزم التوريد والتخصيص الهندسي الشفافة'
                      : 'Delivery & Customization Packages (Bespoke Implementation)'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-arabic">
                  {isAr
                    ? 'تسعير واضح يعتمد على مستوى التخصيص ونطاق العمل، بدون بنود خفية أو مبيعات مضللة:'
                    : 'Clear pricing based on customization depth and scope of delivery, with zero hidden surprises:'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {product.pricingTiers.map((tier, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 flex flex-col justify-between hover:border-slate-300 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                          Tier 0{idx + 1}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700 font-display">
                          {isAr ? tier.priceBadge.ar : tier.priceBadge.en}
                        </span>
                      </div>
                      <h3 className="text-base font-bold font-display text-slate-900">
                        {isAr ? tier.name.ar : tier.name.en}
                      </h3>
                      <p className="text-xs text-slate-600 font-arabic">
                        {isAr ? tier.tagline.ar : tier.tagline.en}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200 space-y-2">
                      <span className="text-[11px] font-bold text-slate-800 font-arabic block">
                        {isAr ? 'البنود المشمولة:' : 'Included Features:'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-600 font-arabic">
                        {(isAr ? tier.features.ar : tier.features.en).map((inc, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-tight">{inc}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2 text-[10px] text-slate-500 font-arabic border-t border-slate-100">
                        <span className="font-semibold">{isAr ? 'ملائم لـ: ' : 'Ideal for: '}</span>
                        {isAr ? tier.idealFor.ar : tier.idealFor.en}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cloud SaaS Hosting Tiers (If available) */}
          {product.saasTiers && product.saasTiers.length > 0 && (
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    {isAr
                      ? 'خيارات الاستضافة السحابية المدارة (SaaS Hosting)'
                      : 'Managed Cloud SaaS Hosting Tiers'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-arabic">
                  {isAr
                    ? 'استضافة سحابية مدارة ومعزولة تشمل الصيانة الدورية والنسخ الاحتياطي المستمر:'
                    : 'Managed, isolated cloud hosting including routine updates, automated backups, and engineering maintenance:'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {product.saasTiers.map((tier, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold font-display text-slate-900">
                          {isAr ? tier.name.ar : tier.name.en}
                        </h3>
                        <span className="text-xs font-bold text-blue-700 font-display">
                          {isAr ? tier.priceBadge.ar : tier.priceBadge.en}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-arabic">
                        {isAr ? tier.tagline.ar : tier.tagline.en}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-blue-200/60 space-y-1.5">
                      <ul className="space-y-1.5 text-xs text-slate-600 font-arabic">
                        {(isAr ? tier.features.ar : tier.features.en).map((inc, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2 text-[10px] text-slate-500 font-arabic border-t border-blue-100">
                        <span className="font-semibold">{isAr ? 'ملائم لـ: ' : 'Ideal for: '}</span>
                        {isAr ? tier.idealFor.ar : tier.idealFor.en}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Transparency Principles (If available) */}
          {product.transparencyPrinciples && (
            <div className="pt-8 border-t border-slate-100 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                  {isAr
                    ? product.transparencyPrinciples.title.ar
                    : product.transparencyPrinciples.title.en}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(isAr
                  ? product.transparencyPrinciples.points.ar
                  : product.transparencyPrinciples.points.en
                ).map((principle, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-700 font-arabic"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deployment & Customization Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-100 font-arabic text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Server className="w-4 h-4 text-cyan-600" />
                <span>{isAr ? 'خيارات النشر والاستضافة' : 'Deployment Options'}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {isAr
                  ? 'استضافة سحابية مدارة بالكامل من نوڤيكسا أو نشر معزول على خوادم العميل السحابية الخاصة.'
                  : 'Fully managed Novixa cloud hosting or single-tenant instances deployed to your private cloud.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Wrench className="w-4 h-4 text-cyan-600" />
                <span>{isAr ? 'التخصيص وتكامل الـ APIs' : 'Customization & Integrations'}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {isAr
                  ? 'تخصيص الهوية البصرية، تكامل بوابات الدفع الإلكتروني، وتنبيهات الواتساب الآلية.'
                  : 'Visual branding adaptation, payment gateways, and automated WhatsApp/SMS webhooks.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Shield className="w-4 h-4 text-cyan-600" />
                <span>{isAr ? 'الدعم الهندسي والصيانة' : 'Engineering Support'}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {isAr
                  ? 'تحديثات أمنية دورية، نسخ احتياطي يومي مجدول، ودعم فني هندسي مباشر بدون وسطاء.'
                  : 'Routine security patches, automated daily backups, and direct engineering support.'}
              </p>
            </div>
          </div>

          {/* Frequently Asked Questions (If available) */}
          {product.faqs && product.faqs.length > 0 && (
            <div className="pt-8 border-t border-slate-100 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    {isAr ? 'الأسئلة الشائعة حول المنظومة' : 'Frequently Asked Questions'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-arabic">
                  {isAr
                    ? 'إجابات واضحة عن الأسئلة التشغيلية، والملكية، والتكاملات التقنية:'
                    : 'Clear answers on operational workflows, software ownership, and technical integrations:'}
                </p>
              </div>

              <div className="space-y-3.5">
                {product.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                  >
                    <h3 className="text-sm font-bold font-arabic text-slate-900">
                      {isAr ? faq.question.ar : faq.question.en}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-arabic leading-relaxed">
                      {isAr ? faq.answer.ar : faq.answer.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Final Call to Action Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold font-display">
                {isAr
                  ? 'جاهز لنشر منظومتك العقارية أو تخصيص نسختك الخاصة؟'
                  : 'Ready to deploy or customize your operational system?'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-arabic max-w-2xl leading-relaxed">
                {isAr
                  ? 'تواصل معنا مباشرة لنناقش متطلباتك التشغيلية، ونختار الحزمة المناسبة لنشاطك، ونبدأ في تهيئة بيئة العمل ونشر النظام خلال الجدول الزمني المحدد.'
                  : 'Get in touch directly to discuss your operational requirements, choose the right delivery package, and provision your isolated environment.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isAr ? 'محادثة عبر واتساب' : 'Chat via WhatsApp'}</span>
              </a>
              <Link
                href={`/${lang}/contact?product=${product.id}`}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer border border-white/10"
              >
                <span>{isAr ? 'نموذج التواصل والاستشارة' : 'Inquiry Form'}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="pt-2">
          <Link
            href={`/${lang}/products`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-cyan-700 transition-colors"
          >
            <ArrowIcon className="w-4 h-4" />
            <span>{isAr ? 'العودة لكتالوج المنتجات والمنصات' : 'Back to Product Catalog'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
