/**
 * Questions Novixa is actually asked, with answers that match what the rest of
 * the site says.
 *
 * Every entry is rendered visibly on `/{lang}/faq` and marked up as FAQPage
 * structured data from the *same* source. Google treats FAQ markup that does
 * not match visible content as a policy violation, and the usual way sites
 * trip that is by keeping the markup in one file and the page copy in another
 * until they drift.
 *
 * Answers stay inside what is verifiable: delivery targets and engagement
 * mechanics that Novixa controls, never invented client outcomes, headcounts,
 * years in business, certifications or round-the-clock support.
 *
 * Production reads FAQs from the admin content store, which inserts a source
 * entry only the first time its id is seen. A new question therefore reaches
 * the live site on the next deploy; a changed answer does not. To correct an
 * existing answer, add a migration that rewrites it only while it still
 * equals the old seed text (see migration 4 in src/lib/leads/migrations.ts).
 */

export interface FaqItem {
  id: string;
  /** Groups questions under a heading on the page. */
  topic: 'engagement' | 'delivery' | 'ownership' | 'operations';
  question: { ar: string; en: string };
  answer: { ar: string; en: string };
}

export const FAQ_TOPICS: Record<FaqItem['topic'], { ar: string; en: string }> = {
  engagement: { ar: 'كيف نبدأ العمل معاً', en: 'Starting an engagement' },
  delivery: { ar: 'التنفيذ والمواعيد', en: 'Delivery & timelines' },
  ownership: { ar: 'الملكية والعقود', en: 'Ownership & contracts' },
  operations: { ar: 'التشغيل بعد الإطلاق', en: 'Life after launch' },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'custom-vs-ready',
    topic: 'engagement',
    question: {
      ar: 'كيف أعرف هل أحتاج نظاماً مخصصاً أم حلاً جاهزاً؟',
      en: 'How do I know whether I need a custom system or a ready solution?',
    },
    answer: {
      ar: 'القاعدة العملية: إذا كانت عمليتك تشبه إلى حد بعيد ما تفعله المطاعم أو مكاتب العقارات الأخرى، فالحل الجاهز يوفّر عليك وقتاً وتكلفة، لأن الأساس مبني ومختبر ونهيّئه بهويتك. أما إذا كان نموذج عملك يحتوي على منطق تشغيلي لا تجده في أي برنامج جاهز — تسعير غير تقليدي، دورة موافقات خاصة، تكامل مع أنظمة قديمة — فالبناء المخصص هو الخيار الصحيح. نحدد هذا معك في جلسة نطاق قصيرة قبل أن تلتزم بأي شيء، وقد ننصحك أحياناً بأداة جاهزة من السوق إن كانت تكفيك.',
      en: 'The practical test: if your operation closely resembles what other restaurants or property offices do, a ready solution saves you time and cost, because the foundation already exists and is configured under your brand. If your model carries operational logic no off-the-shelf product has — unusual pricing, a bespoke approval chain, integration with a legacy system — custom is the right call. We settle this with you in a short scoping session before you commit to anything, and sometimes we will point you to an existing tool on the market if it is enough.',
    },
  },
  {
    id: 'first-step',
    topic: 'engagement',
    question: {
      ar: 'ما هي أول خطوة عملية للبدء؟',
      en: 'What is the first practical step?',
    },
    answer: {
      ar: 'جلسة نطاق قصيرة. نجلس مع من يدير العملية فعلياً — لا مع من يشرحها فقط — ونمر على دورة العمل الحالية ونقاط الاحتكاك اليومية. مخرج هذه الجلسة وثيقة نطاق ومتطلبات (PRD) تصف ما سيُبنى بالضبط، قبل كتابة أي كود وقبل أي التزام مالي.',
      en: 'A short scoping session. We sit with whoever actually runs the operation — not only whoever can describe it — and walk the current workflow and its daily friction points. The output is a scope and requirements document describing exactly what will be built, before any code is written and before any financial commitment.',
    },
  },
  {
    id: 'pricing',
    topic: 'engagement',
    question: {
      ar: 'لماذا لا تنشرون الأسعار على الموقع؟',
      en: 'Why are prices not published on the site?',
    },
    answer: {
      ar: 'ننشر الأسعار حيث يكون النطاق ثابتاً: لمنتج «نوڤيكسا عقار» باقات منشورة على صفحته تبدأ من 500$، ومُحجِّم مجاني. أما الأنظمة المخصصة فلا نضع لها رقماً عاماً، لأن نظام حجوزات لعيادة واحدة ونظام حجوزات لسلسلة من ستة فروع مع بوابة دفع يحملان الاسم نفسه ويختلفان في الكلفة كثيراً. الرقم النهائي يُحدَّد بعد جلسة النطاق ويُثبَّت في العقد.',
      en: 'We publish prices where the scope is fixed: Novixa Aqar has published tiers on its page starting at $500, and Muhajim is free. Custom systems get no public figure, because a booking system for one clinic and one for a six-branch chain with a payment gateway carry the same name and very different costs. The final figure is agreed after the scoping session and fixed in the contract.',
    },
  },
  {
    id: 'timeline',
    topic: 'delivery',
    question: {
      ar: 'ما مدة تنفيذ المشروع؟',
      en: 'How long does a project take?',
    },
    answer: {
      ar: 'للحلول الجاهزة التي لها نسخة تجريبية (المطاعم وعقار) هدفنا 5 إلى 14 يوم عمل للتهيئة القياسية، وتطول المدة مع التخصيص وعدد الفروع ونقل البيانات. الأنظمة المخصصة تُسلَّم على مراحل: كل مرحلة لها مخرج محدد وعرض حي قبل الانتقال للتالية، فترى تقدماً ملموساً بدل انتظار تسليم واحد في النهاية. المدة الإجمالية تُقدَّر في وثيقة النطاق وتُكتب في العقد.',
      en: 'For ready solutions that have a demo (restaurants and Aqar) our target is 5 to 14 working days for a standard setup; customisation, extra branches and data migration add to that. Custom systems are delivered in stages: each stage has a defined output and a live walkthrough before the next begins, so you see real progress instead of waiting for one delivery at the end. The overall duration is estimated in the scope document and written into the contract.',
    },
  },
  {
    id: 'arabic-first',
    topic: 'delivery',
    question: {
      ar: 'هل الأنظمة تدعم العربية فعلاً أم مجرد ترجمة؟',
      en: 'Do the systems genuinely support Arabic, or is it just a translation?',
    },
    answer: {
      ar: 'العربية هي اللغة الأساسية في كل ما نبنيه، وليست طبقة تُضاف في النهاية. هذا يعني اتجاه واجهة صحيح من اليمين لليسار في كل شاشة، وخطوطاً عربية مناسبة للقراءة الطويلة، وترتيباً صحيحاً للأرقام والتواريخ والعملات، وطباعة فواتير وتقارير بالعربية دون كسر في التنسيق. هذا الموقع نفسه مبني بالطريقة ذاتها.',
      en: 'Arabic is the primary language in everything we build, not a layer added at the end. That means correct right-to-left direction on every screen, Arabic typefaces suited to sustained reading, correct handling of numbers, dates and currency, and Arabic invoices and reports that print without breaking. This site itself is built the same way.',
    },
  },
  {
    id: 'source-code',
    topic: 'ownership',
    question: {
      ar: 'هل أملك الكود المصدري؟',
      en: 'Do I own the source code?',
    },
    answer: {
      ar: 'في الأنظمة المخصصة: نعم، تُسلَّم مستودعات الكود كاملة مع التوثيق، والملكية منصوص عليها في العقد ولا نربطك بمنصة مغلقة. في المنتجات الجاهزة مثل «عقار» تختار بين نموذجين: اشتراك باستضافة مُدارة من نوڤيكسا (تملك فيه بياناتك لا الكود)، أو ترخيص الكود ونشره على خوادمك. وأي مكوّن مفتوح المصدر داخل النظام يبقى خاضعاً لرخصته الأصلية، ونوضّح ذلك في العقد.',
      en: 'For custom systems: yes — the full code repositories are handed over with documentation, ownership is stated in the contract, and we do not tie you to a closed platform. For ready products such as Aqar you choose between two models: a subscription on managed Novixa hosting (you own your data, not the code), or a licence to the code deployed on your own servers. Any open-source component inside the system stays under its original licence, and the contract says so.',
    },
  },
  {
    id: 'nda',
    topic: 'ownership',
    question: {
      ar: 'هل توقعون اتفاقية عدم إفصاح؟',
      en: 'Will you sign a non-disclosure agreement?',
    },
    answer: {
      ar: 'نعم، ونوقعها قبل أن تشاركنا أي تفاصيل حساسة عن عملك أو بياناتك. الاتفاقية متبادلة وتغطي بيانات العملاء والعمليات والأرقام التي نطّلع عليها أثناء العمل.',
      en: 'Yes, and we sign it before you share any sensitive detail about your business or your data. The agreement is mutual and covers the customer data, operations and figures we see during the engagement.',
    },
  },
  {
    id: 'hosting',
    topic: 'operations',
    question: {
      ar: 'هل يجب أن أستضيف النظام عندكم؟',
      en: 'Do I have to host with you?',
    },
    answer: {
      ar: 'لا. نوفر استضافة سحابية مدارة لمن يفضّل ألا يتعامل مع الخوادم إطلاقاً، وهي الخيار الأكثر اختياراً. ويمكن بنفس القدر نشر النظام على حسابك السحابي الخاص أو بنيتك التحتية، وتسليمك إعدادات النشر كاملة. القرار لك، ولا يغيّر شيئاً في ملكيتك للكود.',
      en: 'No. We offer managed cloud hosting for teams who would rather not deal with servers at all, which is what most choose. The system can equally be deployed to your own cloud account or infrastructure, with the full deployment configuration handed over. It is your call, and it changes nothing about your ownership of the code.',
    },
  },
  {
    id: 'after-launch',
    topic: 'operations',
    question: {
      ar: 'ماذا يحدث بعد الإطلاق؟ هل تختفون؟',
      en: 'What happens after launch — do you disappear?',
    },
    answer: {
      ar: 'البرمجيات تحتاج رعاية مستمرة لتبقى سريعة وآمنة. نقدم عقود صيانة ودعم واضحة تغطي إصلاح الأخطاء، التحديثات الأمنية، تحديث المكتبات لمنع تراكم الديون التقنية، ومراقبة الجاهزية. التواصل يكون مع مهندسي النظام مباشرة، لا عبر طبقة دعم غير تقنية. ويمكنك أيضاً أخذ الكود وإدارته بفريقك الداخلي إن رغبت.',
      en: 'Software needs ongoing care to stay fast and secure. We offer clear maintenance and support agreements covering bug fixes, security updates, dependency upgrades that stop technical debt accumulating, and uptime monitoring. You talk to the engineers who built the system, not a non-technical support tier. You are equally free to take the code and run it with your own team.',
    },
  },
  {
    id: 'existing-system',
    topic: 'operations',
    question: {
      ar: 'لدي نظام قديم يعمل. هل يجب استبداله بالكامل؟',
      en: 'I have an old system that works. Does it have to be replaced entirely?',
    },
    answer: {
      ar: 'غالباً لا، والاستبدال الكامل عادةً أسوأ خيار متاح. الأكثر جدوى هو تحديث تدريجي: نبقي النظام الحالي يعمل ونبني حوله، أو نربطه عبر واجهات برمجية، أو ننقل جزءاً واحداً مؤلماً في كل مرة. نقيّم الحالة أولاً ونقول لك بصراحة إن كان الأفضل هو البقاء على ما لديك مع تحسينات محدودة.',
      en: 'Usually not — a full replacement is often the worst available option. The more workable path is incremental modernisation: keep the current system running and build around it, connect it through APIs, or move one painful part at a time. We assess first, and we will tell you plainly if the better answer is keeping what you have with limited improvements.',
    },
  },
  {
    id: 'demo-what',
    topic: 'engagement',
    question: {
      ar: 'ماذا أرى في النسخ التجريبية، وهل البيانات فيها حقيقية؟',
      en: 'What do the demos show, and is the data in them real?',
    },
    answer: {
      ar: 'لدينا نسخ تجريبية عامة تجرّبها بنفسك: نسختان من «عقار»، ومطعم «بيتزا نوڤا» للطلب المسبق وشاشة المطبخ، وأداة مُحجِّم. كل البيانات فيها وهمية لأغراض العرض — لا عملاء ولا طلبات ولا أرقام حقيقية. نظام الحجوزات يُعرض في جلسة موجّهة لعدم وجود نسخة عامة بعد، و«نبض» ما زال مفهوماً لم يُطلق. حالة كل منتج مكتوبة على بطاقته.',
      en: 'There are public demos you can try yourself: two Aqar instances, the "Pizza Nova" restaurant for order-ahead and the kitchen display, and the Muhajim tool. All the data in them is synthetic, for demonstration only — no real customers, orders or figures. The booking system is shown in a guided session because it has no public demo yet, and Pulse is still an unreleased concept. Each product card states its status.',
    },
  },
  {
    id: 'cost-factors',
    topic: 'engagement',
    question: {
      ar: 'ما الذي يحدد تكلفة النظام؟',
      en: 'What determines what a system costs?',
    },
    answer: {
      ar: 'أكبر العوامل: عدد الأدوار والمستخدمين والشاشات، والتكاملات الخارجية (بوابات الدفع، الرسائل، الأنظمة الحكومية أو المحاسبية)، ونقل البيانات من نظام قائم، وعدد الفروع، ونموذج الاستضافة، ومستوى الدعم بعد الإطلاق. لذلك نطلب جلسة نطاق قبل العرض المالي: كل بند يُذكر في العرض باسمه حتى تعرف بالضبط ما تدفع مقابله وما ليس مشمولاً.',
      en: 'The biggest drivers: the number of roles, users and screens; external integrations (payment gateways, messaging, government or accounting systems); migrating data from an existing system; the number of branches; the hosting model; and the level of support after launch. That is why a scoping session comes before the quote: every item is named in the offer, so you know exactly what you are paying for and what is not included.',
    },
  },
  {
    id: 'prepare',
    topic: 'engagement',
    question: {
      ar: 'ماذا أجهّز قبل التواصل معكم؟',
      en: 'What should I prepare before getting in touch?',
    },
    answer: {
      ar: 'لا تحتاج مواصفات تقنية. يكفي أن تصف المشكلة التي تريد حلها، ومن سيستخدم النظام، وكيف تعملون اليوم (دفاتر، إكسل، واتساب، برنامج قديم)، وأي نظام آخر يجب الربط معه. إن كانت لديك أمثلة لنماذج أو تقارير تستخدمونها فأرسلها؛ توفّر وقتاً كثيراً في جلسة النطاق.',
      en: 'You do not need a technical specification. Describe the problem you want solved, who will use the system, how you work today (notebooks, spreadsheets, WhatsApp, an old program) and any other system it must connect to. If you have sample forms or reports you use, send them; they save a lot of time in the scoping session.',
    },
  },
  {
    id: 'outside-yemen',
    topic: 'delivery',
    question: {
      ar: 'هل تعملون مع شركات خارج اليمن؟',
      en: 'Do you work with businesses outside Yemen?',
    },
    answer: {
      ar: 'نعم. فريقنا في المكلا، حضرموت، والعمل يتم عن بُعد: جلسات نطاق وعروض حية عبر الإنترنت، ومراجعات دورية لكل مرحلة، وتواصل مكتوب عبر البريد أو الواتساب. السوق الذي نستهدفه هو اليمن والسعودية والخليج، ولذلك نبني بالعربية أولاً ونراعي العملات والتواريخ المحلية.',
      en: 'Yes. We are based in Mukalla, Hadramout, and the work is remote: online scoping sessions and live walkthroughs, a review at each stage, and written communication by email or WhatsApp. Our market is Yemen, Saudi Arabia and the Gulf, which is why we build Arabic-first and handle local currencies and dates.',
    },
  },
  {
    id: 'your-data',
    topic: 'ownership',
    question: {
      ar: 'من يملك بياناتي، وهل أستطيع تصديرها؟',
      en: 'Who owns my data, and can I export it?',
    },
    answer: {
      ar: 'بياناتك ملكك في كل النماذج، بما فيها الاشتراك على استضافتنا. يحق لك طلب نسخة كاملة منها بصيغة قياسية في أي وقت وعند إنهاء التعاقد، ويُكتب ذلك في العقد مع مدة الاحتفاظ بعد الإنهاء وطريقة الحذف.',
      en: 'Your data is yours under every model, including a subscription on our hosting. You can request a full copy in a standard format at any time and when the contract ends; the contract states this, along with how long data is kept after termination and how it is deleted.',
    },
  },
  {
    id: 'support-hours',
    topic: 'operations',
    question: {
      ar: 'ما أوقات الدعم، وكم تستغرق الاستجابة؟',
      en: 'What are the support hours, and how fast is the response?',
    },
    answer: {
      ar: 'تُكتب في اتفاقية الخدمة لكل عميل: قنوات التواصل، وأوقات العمل (بتوقيت اليمن، UTC+3)، وزمن الاستجابة حسب خطورة المشكلة. لا نعلن دعماً بشرياً متواصلاً ليلاً ونهاراً لأننا لا نقدمه بهذه الصيغة؛ ما نقدمه هو فحوص آلية لصحة النظام وتنبيه عند الفشل، ومهندسون يعرفون نظامك يتولون المعالجة.',
      en: "They are written into each client's service agreement: contact channels, working hours (Yemen time, UTC+3) and response times by severity. We do not advertise round-the-clock human support because we do not offer it in that form; what we provide is automated health checks with alerts on failure, and engineers who know your system handling the fix.",
    },
  },
  {
    id: 'hosting-location',
    topic: 'operations',
    question: {
      ar: 'أين تُستضاف أنظمتي وبياناتي؟',
      en: 'Where are my systems and data hosted?',
    },
    answer: {
      ar: 'يُتفق على ذلك لكل مشروع. على الاستضافة المُدارة من نوڤيكسا تعمل الأنظمة على خوادم سحابية خلف شبكة توزيع محتوى، مع نسخ احتياطي مجدول. وإن كانت لديك متطلبات بأن تبقى البيانات في بلد معيّن أو لدى مزود محدد، ننشر النظام على حسابك لدى ذلك المزود. لا نعد بالامتثال لتنظيم معيّن قبل دراسة متطلباته معك.',
      en: 'It is agreed per project. On Novixa managed hosting, systems run on cloud servers behind a content delivery network, with scheduled backups. If you need data to stay in a particular country or with a particular provider, we deploy the system to your account with that provider. We do not promise compliance with a specific regulation before reviewing its requirements with you.',
    },
  },
];
