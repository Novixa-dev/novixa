'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import type { Language } from '@/types';
import { READY_SOLUTIONS } from '../../content/data';
import {
  UtensilsCrossed,
  CalendarCheck,
  Users,
  PackageCheck,
  HeartPulse,
  GraduationCap,
  Building2,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Zap,
  AlertTriangle,
  UserCheck,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, RevealCard, RevealGroup, RevealItem } from '@/components/ui/Reveal';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  UtensilsCrossed,
  CalendarCheck,
  Users,
  PackageCheck,
  HeartPulse,
  GraduationCap,
  Building2,
  ShieldCheck,
};

// Rich frontline human context for each ready solution
interface SolutionHumanMeta {
  beneficiaryRole: { ar: string; en: string };
  humanFriction: { ar: string; en: string };
  humanEase: { ar: string; en: string };
  tagCode: string;
}

const HUMAN_META_MAP: Record<string, SolutionHumanMeta> = {
  'restaurant-solution': {
    beneficiaryRole: {
      ar: 'مشرف الصالة، كاشير نقطة البيع، ورئيس طهاة المطبخ',
      en: 'Floor Supervisor, Cashier & Head Kitchen Chef',
    },
    humanFriction: {
      ar: 'صراخ وارتباك في ساعات الذروة، تذاكر ورقية تضيع بين الأطباق، وزبائن غاضبون بسبب تأخر أو خلط الطلبات.',
      en: 'Peak-hour shouting, paper order chits lost near cooking stations, and frustrated guests waiting on mixed-up tickets.',
    },
    humanEase: {
      ar: 'تصل طلبات الطاولات والـ QR لشاشات المطبخ فوراً بترتيب الورود، الكاشير يتحكم بالمخزون، والعمل يجري بهدوء تام.',
      en: 'Table and QR orders route instantly to kitchen displays by exact arrival time, the cashier stays in control, and the floor operates in total calm.',
    },
    tagCode: 'SOL-RES',
  },
  'booking-solution': {
    beneficiaryRole: {
      ar: 'مسؤولة الاستقبال والجدولة، الأطباء والمختصون، والمراجعون',
      en: 'Reception Coordinator, Doctors & Patients',
    },
    humanFriction: {
      ar: 'قضاء ساعات يومياً في محادثات الواتساب لتنسيق موعد، ثم يتغيب بعض العملاء دون سابق إنذار فيبقى الموعد فارغاً.',
      en: 'Hours a day spent on WhatsApp coordinating time slots, only for some clients to no-show without notice and leave the slot empty.',
    },
    humanEase: {
      ar: 'بوابة حجز يختار فيها العميل وقته، مع خيار عربون وتذكير قبل الموعد يقلّل الغياب.',
      en: 'A self-serve booking portal with an optional deposit and a reminder before each appointment, to cut no-shows.',
    },
    tagCode: 'SOL-BOOK',
  },
  'crm-solution': {
    beneficiaryRole: {
      ar: 'مدير المبيعات، مسؤولو الصفقات الميدانيون، وفريق المتابعة',
      en: 'Sales Director, Field Closers & Follow-Up Team',
    },
    humanFriction: {
      ar: 'جهات الاتصال مبعثرة في هواتف المناديب الشخصية، عملاء يتم نسيانهم لأسابيع، والإدارة لا تعرف حجم الصفقات المتوقعة.',
      en: 'Customer contacts trapped in sales reps personal phones, leads forgotten for weeks, and management guessing at quarterly revenue.',
    },
    humanEase: {
      ar: 'لوحة صفقات بصرية تعرض مسار كل عميل من الاستفسار إلى العقد، مع تنبيهات متابعة آلية وعروض أسعار فورية بـ PDF.',
      en: 'Visual deal pipeline showing every prospect from inquiry to contract, with automated follow-up triggers and 1-click PDF quotations.',
    },
    tagCode: 'SOL-CRM',
  },
  'inventory-solution': {
    beneficiaryRole: {
      ar: 'مشرف المستودع المركزي، أمناء العهد في الفروع، ومدير المشتريات',
      en: 'Central Warehouse Head, Branch Stock Keepers & Procurement',
    },
    humanFriction: {
      ar: 'فروقات جرد شهرية تسبب نزاعات مستمرة، بضائع تضيع أثناء النقل بين الفروع دون إيصالات، ونفاد مفاجئ لأصناف حيوية.',
      en: 'Monthly inventory variances causing constant friction, items lost in inter-branch transit without proof, and unexpected stockouts.',
    },
    humanEase: {
      ar: 'مزامنة لحظية عبر الباركود، طلبات تحويل رقمية تتطلب موافقة المستلم، وتنبيهات مبكرة قبل وصول الكميات للحد الأدنى.',
      en: 'Real-time barcode scanning, digital transfer requests requiring dual-party signoff, and proactive replenishment warnings.',
    },
    tagCode: 'SOL-INV',
  },
  'clinic-solution': {
    beneficiaryRole: {
      ar: 'الأطباء، كادر التمريض، مسؤول السجلات الطبية، والمرضى',
      en: 'Attending Physicians, Nurses, Medical Records Staff & Patients',
    },
    humanFriction: {
      ar: 'تكدس ملفات ورقية قديمة وصعوبة قراءة خط الروشتات، وضياع نتائج الفحوصات السابقة للمريض عند مراجعة عيادة أخرى.',
      en: 'Piles of worn paper folders, illegible handwriting, and misplaced diagnostic labs when patients visit multiple clinics.',
    },
    humanEase: {
      ar: 'ملف طبي إلكتروني موحد يفتحه الطبيب بثوانٍ، كتابة وصفات إلكترونية واضحة، وإرسال تنبيهات المراجعة للواتساب.',
      en: 'Unified EHR opened in seconds, clear digital e-prescriptions, and automated WhatsApp follow-up schedules sent straight to the patient.',
    },
    tagCode: 'SOL-MED',
  },
  'property-solution': {
    beneficiaryRole: {
      ar: 'مدير الأصول العقارية، الملاك، المستأجرون، والوسطاء',
      en: 'Asset Manager, Property Owners, Tenants & Brokers',
    },
    humanFriction: {
      ar: 'تأخر دفعات الإيجار بسبب نسيان المواعيد، شكاوى المستأجرين من الصيانة التي تضيع في رسائل الواتساب، ونزاعات عمولات الوسطاء.',
      en: 'Missed rent payment dates, maintenance complaints buried in personal chats, and chaotic broker commission tracking.',
    },
    humanEase: {
      ar: 'تنبيهات استحقاق آلية للمستأجرين، بوابة طلبات صيانة رقمية موثقة، وبوابة خاصة للوسطاء مع خريطة الوحدات الشاغرة.',
      en: 'Automated rent due reminders, logged maintenance ticket workflow, and a dedicated broker portal with live unit map availability.',
    },
    tagCode: 'SOL-PROP',
  },
  'school-solution': {
    beneficiaryRole: {
      ar: 'مدير المركز، المعلمون والمدربون، الطلاب وأولياء الأمور',
      en: 'Academy Director, Instructors, Students & Parents',
    },
    humanFriction: {
      ar: 'دفاتر حضور ورقية متهالكة، صعوبة متابعة سداد أقساط الدورات، وطباعة الشهادات واحدة تلو الأخرى يدوياً.',
      en: 'Worn paper attendance logs, manual tuition fee follow-ups, and hours spent manually formatting and signing certificates.',
    },
    humanEase: {
      ar: 'تسجيل إلكتروني للدورات، إشعار فوري لولي الأمر عند الغياب، إصدار جماعي للشهادات المعتمدة بـ QR، وتتبع مالي دقيق.',
      en: 'Online course enrollment, instant absence alerts to parents, 1-click batch certificate issuing with QR verification, and clear ledger.',
    },
    tagCode: 'SOL-EDU',
  },
  'operations-solution': {
    beneficiaryRole: {
      ar: 'الرئيس التنفيذي، مديرو الفروع والأقسام، وفرق العمل الميدانية',
      en: 'CEO, Branch Managers & Field Execution Teams',
    },
    humanFriction: {
      ar: 'طلبات صرف وموافقات تتعطل لأيام في رسائل الواتساب، والمدير لا يملك صورة واضحة عما إذا كانت المهام تنجز أم لا.',
      en: 'Expense approvals stalled in WhatsApp threads, zero SLA accountability, and executives operating without visibility into branch status.',
    },
    humanEase: {
      ar: 'دورة موافقات رقمية بمراحل محددة وزمن إنجاز واضح، لوحة تحكم تعرض مؤشرات الفروع الحية، وسجل تدقيق لكل إجراء.',
      en: 'Structured approval ladder with clear SLA countdowns, live multi-branch health radar, and transparent audit logs for all decisions.',
    },
    tagCode: 'SOL-OPS',
  },
};

export const ReadySolutionsSection = ({ lang: _lang }: { lang?: Language }) => {
  const { language, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [activeId, setActiveId] = useState<string>(READY_SOLUTIONS[0].id);

  const activeSolution = READY_SOLUTIONS.find((s) => s.id === activeId) || READY_SOLUTIONS[0];
  const activeHuman = HUMAN_META_MAP[activeSolution.id] || HUMAN_META_MAP['restaurant-solution'];
  const ActiveIcon = iconMap[activeSolution.iconName] || Zap;

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] relative overflow-hidden border-t border-slate-200/80">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 architectural-grid opacity-10 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-right rtl:text-right ltr:text-left">
            <div className="space-y-4 max-w-3xl">
              <h2 className="text-2xl sm:text-4xl lg:text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-snug">
                {t('أنظمة تشغيل مجربة ومكتملة الميزات.', 'Proven software foundations, ready to deploy.')}
              </h2>
            </div>

            <div className="shrink-0">
              <Link
                href={`/${language}/solutions`}
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors group"
              >
                <span>{t('استكشف كتالوج الحلول بالكامل والباقات', 'Explore All Ready Solutions & Tiers')}</span>
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 text-blue-600" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* 1. Horizontal Interactive Solution Navigator (Pill Switcher) */}
        <Reveal direction="up" delay={0.05}>
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none text-right rtl:text-right ltr:text-left">
            {READY_SOLUTIONS.map((sol) => {
              const IconCmp = iconMap[sol.iconName] || Zap;
              const isSelected = sol.id === activeId;
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setActiveId(sol.id)}
                  className={`shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-slate-900 border-[#38BDF8] text-white shadow-lg shadow-cyan-950/20 ring-1 ring-[#38BDF8]'
                      : 'bg-white border-slate-200/90 text-slate-700 hover:border-cyan-300 hover:bg-slate-50'
                  }`}
                >
                  <IconCmp className={`w-4 h-4 ${isSelected ? 'text-[#38BDF8]' : 'text-slate-500'}`} />
                  <span className={isSelected ? 'text-white' : 'text-slate-800'}>
                    {t(sol.name.ar, sol.name.en)}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                    isSelected ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {t(sol.deliveryDays.ar, sol.deliveryDays.en)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 2. Main Interactive Showcase Stage (The Featured System) */}
        <RevealCard delay={0.08} className="rounded-3xl border border-slate-200/90 bg-white shadow-[0_12px_40px_-10px_rgba(15,23,42,0.08)] overflow-hidden text-right rtl:text-right ltr:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
            >
          
          {/* Header Bar of the Active System */}
          <div className="p-6 sm:p-8 bg-slate-900 text-white border-b border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-[#38BDF8] shrink-0 shadow-inner">
                <ActiveIcon className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display text-white">
                  {t(activeSolution.name.ar, activeSolution.name.en)}
                </h3>
                <p className="text-xs sm:text-sm text-cyan-200/80 font-arabic">
                  {t(activeSolution.tagline.ar, activeSolution.tagline.en)}
                </p>
              </div>
            </div>

            {/* Quick Timing Badge */}
            <div className="flex items-center gap-3 shrink-0 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 border-slate-800 pt-4 lg:pt-0">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-right rtl:text-right ltr:text-left">
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#38BDF8]" />
                  <span>{t('زمن الإطلاق والاستقرار', 'Time to Launch')}</span>
                </div>
                <div className="text-sm font-bold text-white font-mono mt-0.5">
                  {t(activeSolution.deliveryDays.ar, activeSolution.deliveryDays.en)}
                </div>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-8">
            
            {/* 1. The Frontline Human Beneficiary & Comparison (Real Operational Shift) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-700 font-semibold">
                <UserCheck className="w-4 h-4 text-cyan-600" />
                <span>
                  {t('المستفيد الميداني المباشر:', 'Primary Frontline Beneficiary:')}{' '}
                  <span className="text-slate-900 font-bold">{t(activeHuman.beneficiaryRole.ar, activeHuman.beneficiaryRole.en)}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                
                {/* Friction Card (Before Novixa) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-rose-50/70 border border-rose-200/80 text-rose-950 space-y-2.5 font-arabic">
                  <div className="flex items-center gap-2 text-rose-700 text-xs font-mono font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{t('الواقع التشغيلي المجهد (الوضع التقليدي):', 'Manual Frontline Friction (Status Quo):')}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-rose-900 leading-relaxed font-normal">
                    {t(activeHuman.humanFriction.ar, activeHuman.humanFriction.en)}
                  </p>
                </div>

                {/* Resolution Card (With Novixa Ready Solution) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 text-cyan-950 space-y-2.5 font-arabic">
                  <div className="flex items-center gap-2 text-cyan-800 text-xs font-mono font-bold">
                    <Zap className="w-4 h-4 text-cyan-600 shrink-0" />
                    <span>{t('الاستقرار التشغيلي مع نظام نوڤيكسا:', 'Operational Ease with Novixa Platform:')}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-cyan-900 leading-relaxed font-normal">
                    {t(activeHuman.humanEase.ar, activeHuman.humanEase.en)}
                  </p>
                </div>

              </div>
            </div>

            {/* 2. Core System Capabilities Grid (4 Columns) */}
            <div className="space-y-4">
              <div className="text-xs font-mono text-slate-700 font-bold uppercase tracking-wider">
                {t('أهم القدرات والميزات الجاهزة في النظام:', 'Core Operational Capabilities Included:')}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {activeSolution.features[isRtl ? 'ar' : 'en'].slice(0, 6).map((featureText, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3 hover:bg-slate-100/70 transition-colors"
                  >
                    <div className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </div>
                    <span className="text-xs text-slate-800 font-arabic font-medium leading-relaxed">
                      {featureText}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Bottom Action Bar */}
            <div className="pt-4 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-600 font-arabic">
                <span className="font-bold text-slate-900">{t('جاهز للتخصيص الكامل:', 'Fully Configurable:')}</span>{' '}
                {t('يتضمن ربط هويتك، النطاق، بوابات الدفع، والتدريب الميداني.', 'Includes custom domain, visual branding, payment gateway & staff training.')}
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {activeSolution.demoUrl && activeSolution.demoUrl.startsWith('http') && (
                  <a
                    href={activeSolution.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#38BDF8] hover:bg-[#0EA5E9] active:bg-[#0284C7] text-xs sm:text-sm font-bold text-slate-950 transition-all cursor-pointer shadow-md shadow-[#38BDF8]/20"
                  >
                    <span>
                      {activeSolution.demoLabel
                        ? t(activeSolution.demoLabel.ar, activeSolution.demoLabel.en)
                        : t('تجربة الديمو المباشر', 'Try Live Demo')}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <Link
                  href={`/${language}/contact`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-xs sm:text-sm font-bold text-[#38BDF8] transition-all cursor-pointer shadow-md shadow-cyan-950/20"
                >
                  <span className="text-[#38BDF8]">{t('طلب استشارة وعرض تجريبي للنظام', 'Request Live Demo & Scope')}</span>
                  <ArrowIcon className="w-4 h-4 text-[#38BDF8]" />
                </Link>

                <Link
                  href={`/${language}/solutions`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 transition-all cursor-pointer"
                >
                  <span>{t('معاينة كافة الباقات والأسعار', 'View Packages & Pricing')}</span>
                </Link>
              </div>
            </div>

          </div>
            </motion.div>
          </AnimatePresence>
        </RevealCard>

        {/* 3. The Novixa onboarding protocol (target for a standard setup) */}
        <RevealCard delay={0.06} className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-slate-900 text-white border border-slate-800 relative overflow-hidden space-y-8 text-right rtl:text-right ltr:text-left">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
              {t('كيف نحوّل الحل الجاهز إلى نظام يعمل في منشأتك؟ (المدة المستهدفة للتهيئة القياسية: 5–14 يوم عمل)', 'How we turn a ready solution into your live operations (target for a standard setup: 5–14 business days)')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-arabic leading-relaxed">
              {t(
                'نحن لا نبيع برمجيات معلبة ونتركك تواجه التعقيد وحدك. يرافقك فريقنا الهندسي عبر 4 مراحل دقيقة لضمان انتقال سلس دون تعطيل عملك اليومي.',
                'We do not hand over software and leave you alone. Our engineering team accompanies you across 4 structured steps ensuring a zero-downtime transition.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
            {[
              {
                step: '01',
                time: { ar: 'الأيام 1–2', en: 'Days 1–2' },
                title: { ar: 'دراسة نموذج العمل وتخصيص الهوية', en: 'Scope & Visual Branding' },
                desc: {
                  ar: 'جلسة هندسية مباشرة لفهم دورة العمل، وتهيئة السيرفر السحابي المعزول، وربط هويتك البصرية وألوانك ونطاقك الخاص.',
                  en: 'Direct consultation to align workflows, provision isolated cloud server, and bind your brand identity and custom domain.',
                },
              },
              {
                step: '02',
                time: { ar: 'الأيام 3–6', en: 'Days 3–6' },
                title: { ar: 'رفع البيانات وتكامل الأجهزة', en: 'Data Ingestion & Hardware Sync' },
                desc: {
                  ar: 'إدخال قوائم الأصناف والأسعار أو سجلات المرضى والعقارات، وربط الطابعات الحرارية وبوابات الدفع الإلكتروني.',
                  en: 'Importing catalogs, price lists, patient files or unit databases, and configuring thermal receipt printers and payment gateways.',
                },
              },
              {
                step: '03',
                time: { ar: 'الأيام 7–10', en: 'Days 7–10' },
                title: { ar: 'التدريب البشري الميداني للموظفين', en: 'Frontline Staff Hands-on Training' },
                desc: {
                  ar: 'جلسات تدريب عملية مباشرة للكاشير وموظف الاستقبال وفريق العمل على أجهزتهم الفعلية لضمان ثقتهم الكاملة.',
                  en: 'Hands-on workshops for cashiers, receptionists and supervisors, on their own devices, until they are confident.',
                },
              },
              {
                step: '04',
                time: { ar: 'الأيام 11–14', en: 'Days 11–14' },
                title: { ar: 'يوم المحاكاة والإطلاق الرسمي', en: 'Dry-Run Simulation & Go-Live' },
                desc: {
                  ar: 'محاكاة تشغيلية شاملة بدون زبائن للتأكد من انعدام الأخطاء، ثم فتح النظام للجمهور مع دعم هندسي فوري.',
                  en: 'Full end-to-end dry-run rehearsal before customer launch, followed by live production deployment with priority SLA support.',
                },
              },
            ].map((st, sIdx) => (
              <div
                key={sIdx}
                className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3 relative group hover:border-[#38BDF8]/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#38BDF8] bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    STEP {st.step}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {t(st.time.ar, st.time.en)}
                  </span>
                </div>
                <h4 className="text-sm font-bold font-display text-white group-hover:text-[#38BDF8] transition-colors">
                  {t(st.title.ar, st.title.en)}
                </h4>
                <p className="text-xs text-slate-400 font-arabic leading-relaxed">
                  {t(st.desc.ar, st.desc.en)}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-arabic text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
              <span>{t('ضمان الاستقرار الفني: مهندس صيانة مخصص لكل عميل ونسخ احتياطي يومي مشفر.', 'Stability Guarantee: Dedicated engineer assigned to every client with encrypted daily backups.')}</span>
            </div>
            <Link
              href={`/${language}/contact`}
              className="text-[#38BDF8] hover:text-cyan-300 font-semibold inline-flex items-center gap-1 group"
            >
              <span className="text-[#38BDF8]">{t('تحدث مع مهندس الآن لتقييم حل مناسب لنشاطك', 'Talk to an Engineer Now')}</span>
              <ArrowIcon className="w-3.5 h-3.5 text-[#38BDF8] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </RevealCard>

        {/* 4. Complete Catalog Quick Cards (Browse all 8 ready foundations) */}
        <div className="space-y-6 text-right rtl:text-right ltr:text-left">
          <Reveal direction="up">
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900">
                {t('تصفح بقية الحلول الجاهزة المتاحة للطلب الفوري', 'Explore Other Ready Business Systems')}
              </h3>
              <span className="text-xs font-mono text-slate-500">
                {READY_SOLUTIONS.length} {t('حلول مكتملة', 'Foundations')}
              </span>
            </div>
          </Reveal>

          <RevealGroup stagger={0.03} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {READY_SOLUTIONS.map((sol) => {
              const IconCmp = iconMap[sol.iconName] || Zap;
              const isCurrent = sol.id === activeId;
              return (
                <RevealItem key={sol.id} hoverLift={true}>
                  <div
                    onClick={() => setActiveId(sol.id)}
                    className={`w-full h-full p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
                      isCurrent
                        ? 'bg-slate-900 border-[#38BDF8] text-white shadow-xl shadow-cyan-950/20 ring-1 ring-[#38BDF8]'
                        : 'bg-white border-slate-200/90 text-slate-800 hover:border-cyan-300 hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isCurrent ? 'bg-cyan-950 border border-cyan-800 text-[#38BDF8]' : 'bg-slate-100 text-slate-700'
                        }`}>
                          <IconCmp className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold ${
                          isCurrent ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {t(sol.deliveryDays.ar, sol.deliveryDays.en)}
                        </span>
                      </div>

                      <div>
                        <h4 className={`text-sm font-bold font-display line-clamp-1 ${
                          isCurrent ? 'text-white' : 'text-slate-900'
                        }`}>
                          {t(sol.name.ar, sol.name.en)}
                        </h4>
                        <p className={`text-xs mt-1 font-arabic line-clamp-2 ${
                          isCurrent ? 'text-slate-300' : 'text-slate-500'
                        }`}>
                          {t(sol.tagline.ar, sol.tagline.en)}
                        </p>
                      </div>
                    </div>

                    <div className={`pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                      isCurrent ? 'border-slate-800 text-[#38BDF8]' : 'border-slate-100 text-cyan-700'
                    }`}>
                      <span>{isCurrent ? t('معروض حالياً في المنصة ↑', 'Currently Active ↑') : t('معاينة النظام والواقع', 'Inspect Solution')}</span>
                      <ArrowIcon className={`w-3.5 h-3.5 ${isCurrent ? 'text-[#38BDF8]' : 'text-cyan-700'}`} />
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>

      </div>
    </section>
  );
};
