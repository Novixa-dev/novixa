/**
 * Frozen FAQ answer corrections from the 2026-11-21 content audit, applied by
 * migration 4. NEVER edit this file: the migration has run in production.
 *
 * The admin content store inserts each source FAQ only once, so a corrected
 * answer in src/content/faq.ts never reaches a database that already holds the
 * old one. Migration 4 rewrites an answer only while it is still exactly the
 * old seed text — an answer the owner has edited in the admin is left alone.
 *
 * Why: two answers stated a 5–14 day delivery as fact, one said prices are
 * never published (Aqar's are), and one said every client owns the source
 * code (ready products are also offered as a hosted subscription).
 */

type Answer = { ar: string; en: string };

export const FAQ_REVISIONS_2026_11: Array<{ id: string; from: Answer; to: Answer }> = [
  {
    id: 'custom-vs-ready',
    from: {
      ar: 'القاعدة العملية: إذا كانت عمليتك تشبه إلى حد بعيد ما تفعله المطاعم أو العيادات أو مكاتب العقارات الأخرى، فالحل الجاهز يوفّر عليك شهوراً وتكلفة كبيرة، ويُهيَّأ بهويتك ويُنشر خلال 5 إلى 14 يوماً. أما إذا كان نموذج عملك يحتوي على منطق تشغيلي لا تجده في أي برنامج جاهز — تسعير غير تقليدي، دورة موافقات خاصة، تكامل مع أنظمة قديمة — فالبناء المخصص هو الخيار الصحيح. نحدد هذا معك في جلسة نطاق قصيرة قبل أن تلتزم بأي شيء.',
      en: 'The practical test: if your operation closely resembles what other restaurants, clinics or property offices do, a ready solution saves you months and a large share of the cost — configured to your brand and deployed in 5 to 14 days. If your model carries operational logic no off-the-shelf product has — unusual pricing, a bespoke approval chain, integration with a legacy system — custom is the right call. We settle this with you in a short scoping session before you commit to anything.',
    },
    to: {
      ar: 'القاعدة العملية: إذا كانت عمليتك تشبه إلى حد بعيد ما تفعله المطاعم أو مكاتب العقارات الأخرى، فالحل الجاهز يوفّر عليك وقتاً وتكلفة، لأن الأساس مبني ومختبر ونهيّئه بهويتك. أما إذا كان نموذج عملك يحتوي على منطق تشغيلي لا تجده في أي برنامج جاهز — تسعير غير تقليدي، دورة موافقات خاصة، تكامل مع أنظمة قديمة — فالبناء المخصص هو الخيار الصحيح. نحدد هذا معك في جلسة نطاق قصيرة قبل أن تلتزم بأي شيء، وقد ننصحك أحياناً بأداة جاهزة من السوق إن كانت تكفيك.',
      en: 'The practical test: if your operation closely resembles what other restaurants or property offices do, a ready solution saves you time and cost, because the foundation already exists and is configured under your brand. If your model carries operational logic no off-the-shelf product has — unusual pricing, a bespoke approval chain, integration with a legacy system — custom is the right call. We settle this with you in a short scoping session before you commit to anything, and sometimes we will point you to an existing tool on the market if it is enough.',
    },
  },
  {
    id: 'pricing',
    from: {
      ar: 'لأن الرقم بلا نطاق محدد يضلل الطرفين. نظام حجوزات لعيادة واحدة ونظام حجوزات لسلسلة من ستة فروع مع بوابة دفع وتكامل واتساب يحملان الاسم نفسه ويختلفان في الكلفة اختلافاً كبيراً. باقات الحلول الجاهزة المعروضة على الموقع تصف نطاق التهيئة والتسليم بوضوح، والرقم النهائي يُحدد بعد جلسة النطاق ويُثبَّت في العقد.',
      en: 'Because a figure without a defined scope misleads both sides. A booking system for one clinic and a booking system for a six-branch chain with a payment gateway and WhatsApp integration carry the same name and very different costs. The tiers shown on the site describe delivery scope plainly; the final figure is agreed after the scoping session and fixed in the contract.',
    },
    to: {
      ar: 'ننشر الأسعار حيث يكون النطاق ثابتاً: لمنتج «نوڤيكسا عقار» باقات منشورة على صفحته تبدأ من 500$، ومُحجِّم مجاني. أما الأنظمة المخصصة فلا نضع لها رقماً عاماً، لأن نظام حجوزات لعيادة واحدة ونظام حجوزات لسلسلة من ستة فروع مع بوابة دفع يحملان الاسم نفسه ويختلفان في الكلفة كثيراً. الرقم النهائي يُحدَّد بعد جلسة النطاق ويُثبَّت في العقد.',
      en: 'We publish prices where the scope is fixed: Novixa Aqar has published tiers on its page starting at $500, and Muhajim is free. Custom systems get no public figure, because a booking system for one clinic and one for a six-branch chain with a payment gateway carry the same name and very different costs. The final figure is agreed after the scoping session and fixed in the contract.',
    },
  },
  {
    id: 'timeline',
    from: {
      ar: 'الحلول الجاهزة تُهيَّأ وتُنشر خلال 5 إلى 14 يوم عمل حسب حجم التخصيص وعدد الفروع. الأنظمة المخصصة تُسلَّم على مراحل: كل مرحلة لها مخرج محدد وعرض حي قبل الانتقال للتالية، فتبقى ترى تقدماً ملموساً بدلاً من انتظار تسليم واحد في النهاية. المدة الإجمالية تُقدَّر في وثيقة النطاق.',
      en: 'Ready solutions are configured and deployed in 5 to 14 working days, depending on how much customisation and how many branches are involved. Custom systems are delivered in stages: each stage has a defined output and a live walkthrough before the next begins, so you see real progress instead of waiting for one delivery at the end. The overall duration is estimated in the scope document.',
    },
    to: {
      ar: 'للحلول الجاهزة التي لها نسخة تجريبية (المطاعم وعقار) هدفنا 5 إلى 14 يوم عمل للتهيئة القياسية، وتطول المدة مع التخصيص وعدد الفروع ونقل البيانات. الأنظمة المخصصة تُسلَّم على مراحل: كل مرحلة لها مخرج محدد وعرض حي قبل الانتقال للتالية، فترى تقدماً ملموساً بدل انتظار تسليم واحد في النهاية. المدة الإجمالية تُقدَّر في وثيقة النطاق وتُكتب في العقد.',
      en: 'For ready solutions that have a demo (restaurants and Aqar) our target is 5 to 14 working days for a standard setup; customisation, extra branches and data migration add to that. Custom systems are delivered in stages: each stage has a defined output and a live walkthrough before the next begins, so you see real progress instead of waiting for one delivery at the end. The overall duration is estimated in the scope document and written into the contract.',
    },
  },
  {
    id: 'source-code',
    from: {
      ar: 'نعم. تُسلَّم مستودعات الكود كاملة مع التوثيق التقني والمعماري، ولا نحتفظ بأي قيد يمنعك من الانتقال إلى فريق آخر أو مزود استضافة آخر. الملكية منصوص عليها في العقد، ولا نربط النظام بمنصة مغلقة تجعل الخروج مكلفاً.',
      en: 'Yes. The full code repositories are handed over along with technical and architectural documentation, and we keep no lock that prevents you moving to another team or another hosting provider. Ownership is stated in the contract, and we do not tie the system to a closed platform that makes leaving expensive.',
    },
    to: {
      ar: 'في الأنظمة المخصصة: نعم، تُسلَّم مستودعات الكود كاملة مع التوثيق، والملكية منصوص عليها في العقد ولا نربطك بمنصة مغلقة. في المنتجات الجاهزة مثل «عقار» تختار بين نموذجين: اشتراك باستضافة مُدارة من نوڤيكسا (تملك فيه بياناتك لا الكود)، أو ترخيص الكود ونشره على خوادمك. وأي مكوّن مفتوح المصدر داخل النظام يبقى خاضعاً لرخصته الأصلية، ونوضّح ذلك في العقد.',
      en: 'For custom systems: yes — the full code repositories are handed over with documentation, ownership is stated in the contract, and we do not tie you to a closed platform. For ready products such as Aqar you choose between two models: a subscription on managed Novixa hosting (you own your data, not the code), or a licence to the code deployed on your own servers. Any open-source component inside the system stays under its original licence, and the contract says so.',
    },
  },
];

/** SQL string literal, with single quotes doubled. */
function literal(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

export function faqRevisionSql(): string {
  return FAQ_REVISIONS_2026_11.map(
    ({ id, from, to }) => `
      UPDATE content_documents
         SET data = data || jsonb_build_object('answer', ${literal(JSON.stringify(to))}::jsonb,
                                               'updatedAt', to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')),
             updated_at = now()
       WHERE collection = 'faq'
         AND id = ${literal(id)}
         AND data->'answer' = ${literal(JSON.stringify(from))}::jsonb;`
  ).join('\n');
}
