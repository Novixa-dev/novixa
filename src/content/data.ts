import {
  Product,
  ServiceItem,
  ReadySolution,
  SolutionCategory,
  Industry,
  CaseStudy,
  DeployedPlatform,
  ProcessStep,
} from '../types';

export const BRAND_INFO = {
  name: 'Novixa',
  nameArabic: 'نوڤيكسا',
  tagline: {
    ar: 'نبني الأنظمة والمنتجات الرقمية التي تجعل أعمالك تعمل بشكل أفضل.',
    en: 'We build the software systems and digital products that help businesses operate better.',
  },
  subtagline: {
    ar: 'من تطوير الأنظمة المخصصة إلى الحلول الجاهزة والنشر والاستضافة والصيانة، نحول احتياجات الأعمال إلى برمجيات عملية قابلة للنمو.',
    en: 'From custom software and reusable business solutions to deployment, hosting, integrations and ongoing maintenance, Novixa turns real business needs into practical software.',
  },
  positioning: {
    ar: 'شركة هندسة البرمجيات والمنتجات الرقمية وحلول الأعمال',
    en: 'Software Engineering, Digital Products & Business Software Solutions',
  },
  marketScope: {
    ar: 'حلول تقنية عملية للأعمال في اليمن والمنطقة.',
    en: 'Practical business software for Yemen, the GCC and beyond.',
  },
  email: 'hello@novixa.dev',
  // The WhatsApp channel is configured through NEXT_PUBLIC_WHATSAPP_NUMBER
  // (see src/lib/contact-channels.ts) rather than hardcoded here: this field
  // previously held a placeholder number that nobody owns.
  location: {
    ar: 'اليمن • المملكة العربية السعودية • الخليج العربي',
    en: 'Yemen • Saudi Arabia • GCC & Beyond',
  },
  cta: {
    primary: { ar: 'ابدأ مشروعك', en: 'Start Your Project' },
    secondary: { ar: 'استكشف الحلول الجاهزة', en: 'Explore Ready Solutions' },
  },
};

/**
 * 9 Core Customer-Facing Services
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    slug: 'custom-software',
    title: { ar: 'تطوير البرمجيات المخصصة', en: 'Custom Software Development' },
    subtitle: {
      ar: 'هندسة منصات ويب، أنظمة أعمال، لوحات قيادة، وواجهات خلفية مصممة خصيصاً لاحتياجاتك',
      en: 'Bespoke web applications, internal business systems, dashboards, and scalable APIs',
    },
    description: {
      ar: 'عندما تفشل البرامج الجاهزة في تلبية متطلبات نموذج عملك المعقد، نبني لك نظاماً برمجياً متكاملاً من الصفر وفق معمارية برمجية حديثة وقابلة للتوسع.',
      en: 'When generic off-the-shelf software falls short, we engineer tailor-made systems strictly around your proprietary business workflows, security rules, and growth targets.',
    },
    scopeTitle: { ar: 'ما يشمله التطوير المخصص:', en: 'What We Build:' },
    capabilities: {
      ar: [
        'تطبيقات الويب والمنصات التفاعلية (Web Applications)',
        'أنظمة الأعمال وإدارة العمليات الداخلية (Internal Business Systems)',
        'لوحات القيادة والتحليلات المباشرة (Operational Dashboards)',
        'الواجهات البرمجية والأنظمة الخلفية (APIs & High-Performance Backends)',
        'بوابات العملاء والموردين المخصصة (Customer & Vendor Portals)',
        'معمارية سحابية موثوقة وقواعد بيانات مشفرة',
      ],
      en: [
        'Modern High-Performance Web Applications',
        'Internal Business & Operations Management Systems',
        'Executive & Real-Time Operational Dashboards',
        'Robust APIs & High-Throughput Backend Architectures',
        'Custom Customer, Vendor & Broker Portals',
        'Secure Multi-Tenant Cloud Databases',
      ],
    },
    deliverables: {
      ar: ['كود مصدري مملوك بالكامل', 'توثيق تقني ومعماري شامل', 'اختبارات جودة وأمان مؤتمتة', 'بيئة إنتاج مهيأة بالكامل'],
      en: ['100% Proprietary Code Ownership', 'Complete Architecture & API Documentation', 'Automated QA & Security Test Suites', 'Production-Ready Cloud Release'],
    },
    businessValue: {
      ar: 'امتلاك أصل تقني ملك لشركتك بالكامل يمنحك ميزة تنافسية مستدامة.',
      en: 'Full proprietary ownership of your core technology asset with zero vendor lock-in.',
    },
    iconName: 'Code2',
    category: 'engineering',
    categoryBadge: { ar: 'هندسة مخصصة', en: 'Custom Engineering' },
    image: '/images/services/srv-custom-software.jpg',
  },
  {
    id: 'business-solutions',
    slug: 'business-solutions',
    title: { ar: 'حلول برمجيات الأعمال الجاهزة للتخصيص', en: 'Business Software Solutions' },
    subtitle: {
      ar: 'أنظمة متكاملة ومجربة جاهزة للتهيئة والتخصيص السريع للقطاعات المختلفة',
      en: 'Proven, ready-to-customize operational systems for commercial verticals',
    },
    description: {
      ar: 'بدلاً من البدء من الصفر وتحمل تكاليف وأوقات طويلة، نوفر قواعد برمجية مجربة ومكتملة الميزات للمطاعم، الحجوزات، العيادات، المتاجر، المخازن، وإدارة العقارات.',
      en: 'Instead of starting from zero, Novixa provides proven, production-tested software foundations configured, branded, localized, and deployed in days.',
    },
    scopeTitle: { ar: 'القطاعات والأنظمة المغطاة:', en: 'Target Verticals:' },
    capabilities: {
      ar: [
        'أنظمة تشغيل ونقاط بيع المطاعم والمقاهي (Restaurant POS & KDS)',
        'منصات حجز المواعيد والجدولة للعيادات والصالونات (Booking & Scheduling)',
        'أنظمة إدارة علاقات العملاء وفرق المبيعات (CRM & Sales Pipeline)',
        'إدارة المخزون وتتبع حركة المستودعات والفروع (Inventory & Stock Control)',
        'أنظمة إدارة الأملاك والمحافظ العقارية (Real Estate & Property Management)',
        'منصات المعاهد والمراكز التعليمية والتدريبية (Education & Training Hubs)',
      ],
      en: [
        'Restaurant POS, QR Ordering & Kitchen Display Systems',
        'Appointment Booking & Staff Scheduling Platforms',
        'B2B CRM & Customer Pipeline Automation',
        'Multi-Branch Inventory & Stock Movement Engines',
        'Property Portfolio & Real Estate Operations Hubs',
        'Training Institutes & Academy Management Systems',
      ],
    },
    deliverables: {
      ar: ['نظام مكتمل ومخصص بهوية شركتك', 'تدريب الفريق على التشغيل', 'إطلاق خلال أيام إلى أسابيع حسب النطاق', 'استضافة سحابية مدارة'],
      en: ['Branded & Localized Turnkey System', 'Staff Onboarding & Workflow Training', 'Launch in days to weeks, depending on scope', 'Managed Production Cloud Hosting'],
    },
    businessValue: {
      ar: 'إطلاق أسرع وتكلفة أقل من البناء من الصفر، لأن الأساس مبني ومختبر مسبقاً ونهيّئه لنشاطك.',
      en: 'Faster launch and lower cost than building from scratch, because the foundation already exists and is configured for your business.',
    },
    iconName: 'LayoutGrid',
    category: 'engineering',
    categoryBadge: { ar: 'حلول سريعة الإطلاق', en: 'Fast Turnaround' },
    image: '/images/services/srv-business-solutions.jpg',
  },
  {
    id: 'product-development',
    slug: 'product-development',
    title: { ar: 'تطوير المنتجات الرقمية (SaaS)', en: 'Digital Product Development' },
    subtitle: {
      ar: 'من فكرة المنتج المعماري وتجربة المستخدم حتى الإطلاق والنمو المستدام',
      en: 'End-to-end digital product design, multi-tenant engineering, and launch',
    },
    description: {
      ar: 'نساعد رواد الأعمال والشركات على تحويل الأفكار البرمجية إلى منتجات SaaS قابلة للتوسع تجارياً، مع تصميم تجربة مستخدم فائقة الدقة وبنية تحتية مرنة.',
      en: 'We partner with visionary founders and enterprises to engineer scalable SaaS products, balancing modern UX craft with multi-tenant architecture.',
    },
    scopeTitle: { ar: 'دورة بناء المنتج:', en: 'Product Lifecycle:' },
    capabilities: {
      ar: [
        'استكشاف المنتج وتحديد متطلبات السوق (Product Discovery)',
        'تصميم معمارية الأنظمة السحابية (Cloud Architecture & Schema Design)',
        'تصميم واجهات وتجربة المستخدم فائقة السلاسة (UX/UI Engineering)',
        'التطوير البرمجي الكامل للواجهات والخلفيات (Full-Stack Build)',
        'اختبارات الجودة ومطابقة الأداء (Rigorous Testing & Benchmarking)',
        'إطلاق المنتج والتطوير التكراري (Continuous Iteration & Growth)',
      ],
      en: [
        'Product Discovery & Requirements Scoping (PRD)',
        'Multi-Tenant Cloud & Schema Architecture Design',
        'RTL-First High-Contrast UI/UX Design Systems',
        'Type-Safe Full-Stack Full Implementation',
        'Automated Stress Testing & Edge-Case QA',
        'Staged Production Release & Feature Iteration',
      ],
    },
    deliverables: {
      ar: ['نموذج تفاعلي عالي الدقة', 'نظام برمجي سحابي متكامل', 'بنية دفع واشتراكات دورية', 'لوحات تحكم إدارية'],
      en: ['Interactive High-Fidelity Prototype', 'Multi-Tenant Cloud Platform', 'Subscription & Billing Engine', 'Executive Admin Dashboards'],
    },
    businessValue: {
      ar: 'بناء منتج رقمي بقيمة استثمارية حقيقية وتجربة مستخدم عالمية.',
      en: 'Engineering an investment-grade digital product built for recurring growth.',
    },
    iconName: 'Layers',
    category: 'engineering',
    categoryBadge: { ar: 'هندسة منتجات', en: 'Product Engineering' },
    image: '/images/services/srv-product-development.jpg',
  },
  {
    id: 'system-modernization',
    slug: 'system-modernization',
    title: { ar: 'تحديث وتطوير الأنظمة القديمة', en: 'System Modernization' },
    subtitle: {
      ar: 'ترقية الأنظمة المتقادمة، تسريع الأداء، وإعادة بناء قواعد البيانات دون توقف الأعمال',
      en: 'Legacy modernization, database optimization, and zero-downtime migration',
    },
    description: {
      ar: 'إذا كان نظامك الحالي يعاني من البطء، كثرة الأعطال، أو صعوبة التوسع، نقوم بفحص معمارية الكود وإعادة بنائه بتقنيات سحابية حديثة وآمنة مع الحفاظ على بياناتك التاريخية.',
      en: 'If your existing software suffers from slowdowns, crashes, or legacy bottlenecks, we audit and modernize your tech stack without disrupting daily operations.',
    },
    scopeTitle: { ar: 'خدمات التحديث تشمل:', en: 'Modernization Scope:' },
    capabilities: {
      ar: [
        'فحص المعمارية والأداء واكتشاف الثغرات (Architecture & Code Audit)',
        'تحسين وهيكلة قواعد البيانات وتسريع الاستعلامات (Database Tuning)',
        'تحديث وبناء واجهات برمجية حديثة (API Modernization & REST/GraphQL)',
        'ترحيل البيانات والأنظمة إلى السحابة دون انقطاع (Zero-Downtime Migration)',
        'إعادة تصميم تجربة وواجهة المستخدم (Modern UI/UX Redesign)',
        'تعزيز معايير الأمان ومقاومة الأعطال (Hardening & Resilience)',
      ],
      en: [
        'Comprehensive Code & Infrastructure Architecture Audit',
        'Database Optimization, Indexing & Query Acceleration',
        'API Re-architecting (REST, GraphQL & Webhooks)',
        'Zero-Downtime Cloud Migration & Historical Data Transfer',
        'Complete UI/UX Overhaul for Modern Devices',
        'Security Hardening & Fault-Tolerance Engineering',
      ],
    },
    deliverables: {
      ar: ['تقرير تدقيق فني شامل', 'بيئة حديثة قابلة للصيانة', 'بيانات مرحلة ومحققة بالكامل', 'توثيق محدث للنظام'],
      en: ['Technical Audit & Optimization Report', 'Maintainable modern stack', 'Validated Migrated Database', 'Up-to-date System Specs'],
    },
    businessValue: {
      ar: 'إطالة عمر استثماراتك التقنية وخفض عبء الصيانة على المدى الطويل.',
      en: 'Extending software lifespan while drastically slashing maintenance overhead.',
    },
    iconName: 'RefreshCw',
    category: 'modernization',
    categoryBadge: { ar: 'تحديث وترقية', en: 'Modernization' },
    image: '/images/services/srv-legacy-modernization.jpg',
  },
  {
    id: 'deployment-infrastructure',
    slug: 'deployment-infrastructure',
    title: { ar: 'النشر والبنية التحتية السحابية', en: 'Deployment & Cloud Infrastructure' },
    subtitle: {
      ar: 'إعداد الخوادم السحابية، تهيئة النطاقات، شهادات الأمان، وقواعد البيانات المجهزة للإنتاج',
      en: 'Production server setup, domain routing, SSL, backups, and security hardening',
    },
    description: {
      ar: 'خدمة أساسية مرئية نأخذ فيها برمجياتك من مرحلة الكود إلى التشغيل الفعلي المستقر، مع تهيئة الخوادم، بيئات الإنتاج، جدران الحماية، والنسخ الاحتياطي التلقائي.',
      en: 'A first-class, customer-facing service taking your software from repository to rock-solid production deployment, domain routing, SSL, and hardened cloud configurations.',
    },
    scopeTitle: { ar: 'ما نقدمه في النشر والبنية التحتية:', en: 'Infrastructure Scope:' },
    capabilities: {
      ar: [
        'إعداد الخوادم السحابية (VPS / Cloud Instances / Containers)',
        'نشر التطبيقات وإعداد بيئات الإنتاج والتطوير (Staging & Production)',
        'تهيئة أسماء النطاقات والـ DNS وشهادات الأمان (Domain & SSL Setup)',
        'تهيئة وحماية قواعد البيانات السحابية (PostgreSQL / MySQL / Redis)',
        'إعداد خدمات التخزين السحابي والملفات (S3 / Cloud Storage)',
        'تهيئة خوادم البريد الإلكتروني الرسمي والإشعارات (SMTP / Mail Setup)',
        'جدولة النسخ الاحتياطي التلقائي المشفر (Automated Backups)',
        'مراقبة الخوادم وحمايتها من الاختراق والضغط (Monitoring & Hardening)',
      ],
      en: [
        'Cloud Server Provisioning (VPS / Dedicated / Containers)',
        'Staging & High-Availability Production Environments',
        'DNS Configuration, Custom Domains & SSL Encryption',
        'Secure Production Database Provisioning (Postgres / Redis)',
        'Encrypted Object Storage & Media Pipelines (S3-Compatible)',
        'Transactional SMTP & Business Mail Setup',
        'Automated Off-site Daily Encrypted Backups',
        'Security hardening, firewalls and automated uptime checks',
      ],
    },
    deliverables: {
      ar: ['بيئة إنتاج مباشرة ومحصنة', 'شهادات SSL ونطاقات مفعلة', 'لوحة مراقبة للأداء', 'خطة تعافي ونسخ احتياطي'],
      en: ['Live Production Deployment', 'Configured SSL & Domains', 'Uptime & Resource Dashboard', 'Disaster Recovery Plan'],
    },
    businessValue: {
      ar: 'راحة بال تامة وإطلاق خالي من المشاكل التقنية وتوقف الخوادم.',
      en: 'Zero deployment headaches and guaranteed production-grade stability.',
    },
    iconName: 'Server',
    category: 'infrastructure',
    categoryBadge: { ar: 'بنية تحتية ونشر', en: 'Core Infrastructure' },
    image: '/images/services/srv-cloud-deployment.jpg',
  },
  {
    id: 'managed-hosting',
    slug: 'managed-hosting',
    title: { ar: 'الاستضافة المدارة لبرمجيات الأعمال', en: 'Managed Business Software Hosting' },
    subtitle: {
      ar: 'استضافة مخصصة ومراقبة للأنظمة المؤسسية تضمن استقرارك التشغيلي وسرعة استجابة فائقة',
      en: 'Dedicated high-performance cloud hosting engineered for business-critical software',
    },
    description: {
      ar: 'ليست استضافة مشتركة رخيصة للمواقع البسيطة، بل بيئة سحابية مدارة مخصصة لبرمجيات الأعمال الحساسة، مدعومة بمراقبة دورية وتحديثات أمنية ونسخ احتياطي دائم.',
      en: 'Not cheap generic shared web hosting. We provide enterprise-grade managed cloud environments engineered specifically for transactional business applications and SaaS products.',
    },
    scopeTitle: { ar: 'مميزات الاستضافة المدارة:', en: 'Hosting Features:' },
    capabilities: {
      ar: [
        'بيئة مستقلة لكل عميل (Dedicated Environment)',
        'مراقبة آلية لجاهزية النظام وتنبيه عند الفشل (Uptime & Health Monitoring)',
        'نسخ احتياطي مجدول مع إجراء استعادة موثّق (Scheduled Backups)',
        'تحديثات أمنية دورية لنظام التشغيل وحزم البرامج (Security Patching)',
        'دعم فني هندسي مباشر لحل المشكلات التقنية (Direct Technical Support)',
        'تهيئة آمنة ممتثلة لسياسات الخصوصية والبيانات (Secure Configuration)',
      ],
      en: [
        'Dedicated environment per client',
        'Proactive Uptime & Application Health Telemetry',
        'Automated scheduled backups with a documented restore',
        'Routine OS & Runtime Security Vulnerability Patching',
        'Direct Engineering Support for Critical Operational Incidents',
        'Deployment location & access controls agreed in the contract',
      ],
    },
    deliverables: {
      ar: ['اتفاقية مستوى الخدمة (SLA)', 'تقارير دورية عن استقرار الخادم', 'نسخ احتياطية قابلة للاستعادة الموثّقة', 'دعم تقني مستمر'],
      en: ['Uptime SLA Commitment', 'Monthly Infrastructure Health Reports', 'Scheduled Backups with Documented Restore', 'Dedicated Engineering Support'],
    },
    businessValue: {
      ar: 'برمجياتك تعمل بكفاءة مستمرة دون الحاجة لتوظيف مهندس بنية تحتية مفرغ.',
      en: 'Enterprise-grade cloud operations without the high cost of a dedicated DevOps hire.',
    },
    iconName: 'CloudCheck',
    category: 'infrastructure',
    categoryBadge: { ar: 'استضافة مدارة', en: 'Managed Hosting' },
    image: '/images/services/srv-managed-hosting.jpg',
  },
  {
    id: 'maintenance-support',
    slug: 'maintenance-support',
    title: { ar: 'الصيانة والدعم الفني المستمر', en: 'Maintenance & Ongoing Support' },
    subtitle: {
      ar: 'معالجة الأخطاء، التحديثات الأمنية، مراقبة الاستقرار، وإضافة التحسينات الدورية',
      en: 'Proactive bug fixes, security patches, dependency upgrades, and iterative enhancements',
    },
    description: {
      ar: 'البرمجيات كائن حي يحتاج لرعاية دائمة. نقدم عقود صيانة ودعم فني مرنة تضمن بقاء نظامك سريعاً، آمناً، ومتوافقاً مع أحدث معايير التكنولوجيا.',
      en: 'Software is a living operational asset. Our structured maintenance contracts ensure your platform remains lightning-fast, bug-free, and ahead of security vulnerabilities.',
    },
    scopeTitle: { ar: 'ما تتضمنه خطة الصيانة:', en: 'Maintenance Coverage:' },
    capabilities: {
      ar: [
        'إصلاح الأخطاء البرمجية ومعالجة الاستثناءات (Bug Fixes & Patching)',
        'تطبيق التحديثات الأمنية وسد الثغرات (Security Updates)',
        'تحديث الحزم والمكتبات البرمجية دورياً (Dependency Maintenance)',
        'مراقبة الأداء وتحسين سرعة استجابة الصفحات (Performance Tuning)',
        'التحقق الدوري من سلامة النسخ الاحتياطية وقواعد البيانات (Integrity Checks)',
        'إضافة ميزات وتعديلات تشغيلية صغيرة مستمرة (Minor Continuous Enhancements)',
      ],
      en: [
        'Priority Bug Resolution & Crash Diagnostics',
        'Immediate Critical Security Patches',
        'Regular Library & Runtime Dependency Updates',
        'Database Query & Frontend Performance Tuning',
        'Disaster Recovery Testing & Backup Validation',
        'Ongoing Minor Feature Tweaks & UI Improvements',
      ],
    },
    deliverables: {
      ar: ['قناة تواصل وتذاكر دعم سريعة', 'سجل أسبوعي بالتحسينات المنجزة', 'ضمان استجابة للحالات الطارئة', 'مراجعة أداء ربع سنوية'],
      en: ['Direct Ticketing & Communication Channel', 'Changelog of Shipped Patches & Fixes', 'SLA Response Guarantee for Urgent Issues', 'Quarterly System Health Review'],
    },
    businessValue: {
      ar: 'حماية استثمارك البرمجي من التقادم والأعطال المفاجئة التي تعطل أعمالك.',
      en: 'Preventing operational downtime and keeping your software continually modern.',
    },
    iconName: 'ShieldAlert',
    category: 'operations',
    categoryBadge: { ar: 'دعم وصيانة', en: 'Continuous SLA' },
    image: '/images/services/srv-system-maintenance.jpg',
  },
  {
    id: 'automation-integrations',
    slug: 'automation-integrations',
    title: { ar: 'الأتمتة والربط والتكامل (APIs)', en: 'Automation & Integrations' },
    subtitle: {
      ar: 'ربط بوابات الدفع، مسارات الواتساب، شركات الشحن، وأتمتة مسارات العمل بين الأنظمة',
      en: 'Custom API development, payment gateway integration, and WhatsApp automation',
    },
    description: {
      ar: 'نوحّد أنظمتك المعزولة ونلغي الإدخال اليدوي المكرر. نربط برمجياتك ببوابات الدفع الإلكتروني، خدمات الرسائل والواتساب، أنظمة المحاسبة، ومنصات الشحن.',
      en: 'Eliminate manual data entry and fragmented tools. We build secure bridges connecting your software with payment processors, WhatsApp flows, ERPs, and delivery networks.',
    },
    scopeTitle: { ar: 'قدرات الربط والأتمتة:', en: 'Integration Capabilities:' },
    capabilities: {
      ar: [
        'ربط بوابات الدفع الإلكتروني والبطاقات البنكية (Payment Gateways)',
        'أتمتة مسارات وتنبيهات الواتساب الرسمية (WhatsApp Business Workflows)',
        'الربط مع شركات التوصيل والشحن وخرائط التتبع (Logistics & GPS APIs)',
        'تكامل البيانات مع أنظمة المحاسبة وERP (Accounting & ERP Sync)',
        'أتمتة دورة الموافقات والمهام الداخلية (Automated Business Workflows)',
        'بناء وتوثيق واجهات برمجية API خاصة بشركتك (Custom REST & Webhooks)',
      ],
      en: [
        'Payment Gateway Integration (Regional & International)',
        'Official WhatsApp Business Automation & Transactional Alerts',
        'Logistics, Delivery Dispatch & GPS Tracking Integration',
        'ERP & Accounting System Synchronization',
        'Custom Workflow Automation & Multi-Step Trigger Logic',
        'Proprietary REST & Webhook APIs with Full Swagger Docs',
      ],
    },
    deliverables: {
      ar: ['ربط متكامل ومختبر أمنياً', 'مسارات إشعار لحظية', 'لوحة مراقبة العمليات المؤتمتة', 'توثيق تقني للواجهات'],
      en: ['Production-Tested Integration Pipelines', 'Real-time Event Notifications', 'Transaction Audit Dashboard', 'Complete API Specifications'],
    },
    businessValue: {
      ar: 'توفير مئات الساعات البشرية شهرياً والقضاء على أخطاء النقل اليدوي.',
      en: 'Saving hundreds of manual hours every month while eliminating data-entry errors.',
    },
    iconName: 'Workflow',
    category: 'operations',
    categoryBadge: { ar: 'أتمتة وتكامل', en: 'Workflow Automation' },
    image: '/images/services/srv-workflow-automation.jpg',
  },
];

/**
 * 8 Ready-Made Productized Business Software Solutions (Turnkey Foundations)
 */
export const READY_SOLUTIONS: ReadySolution[] = [
  {
    id: 'restaurant-solution',
    slug: 'restaurant-system',
    name: { ar: 'نظام تشغيل وإدارة المطاعم والمقاهي', en: 'Restaurant & Cafe Operating System' },
    shortName: { ar: 'المطاعم والمقاهي', en: 'Restaurants' },
    tagline: {
      ar: 'طلب مسبق واستلام دون انتظار + شاشة مطبخ KDS + أدوات المدير',
      en: 'Order-ahead & scheduled prep + Kitchen Display (KDS) + manager tools',
    },
    category: { ar: 'حلول المطاعم والضيافة', en: 'Hospitality Tech' },
    targetAudience: {
      ar: 'المطاعم، المقاهي، ومطابخ الوجبات السريعة',
      en: 'Restaurants, cafes, and quick-service kitchens',
    },
    problem: {
      ar: 'الاعتماد على الطلبات المشتتة عبر الهاتف والواتساب، ازدحام طوابير الاستلام، وغياب توقيت التحضير على شاشة المطبخ.',
      en: 'Orders scattered across phone calls and WhatsApp, pickup queues, and no scheduled preparation timing on the kitchen screen.',
    },
    solutionSummary: {
      ar: 'نظام ويب يربط قائمة الطلب المسبق وموعد الاستلام بشاشة المطبخ (KDS) وأدوات المدير، مع إمكانية إضافة قوائم الطاولات وتعدد الفروع ضمن التخصيص.',
      en: 'A web platform connecting order-ahead menus and pickup scheduling directly to the kitchen display (KDS) and manager dashboard, with table QR and multi-branch options scoped on request.',
    },
    deliveryDays: { ar: '5–14 يوم عمل (تقديري)', en: '5–14 business days (estimate)' },
    deliveryTimelineBadge: { ar: 'مدة تقديرية: 5–14 يوم عمل للتهيئة القياسية', en: 'Estimate: 5–14 business days for a standard setup' },
    features: {
      ar: [
        'قائمة رقمية تفاعلية مع خيارات الأحجام والإضافات والتخصيص',
        'محرك تحضير مجدول حسب موعد الاستلام ليخرج الطلب جاهزاً في وقته',
        'شاشة المطبخ (KDS) لفرز وتحضير الطلبات حسب الموعد والأولوية',
        'الدفع عند الاستلام أو عبر التحويل المحلي مع رفع إشعار التحويل',
        'لوحة مدير للطلبات والقائمة والقسائم والإيقاف الطارئ للطلبات',
        'خيارات موسعة عند الطلب: قائمة QR للطاولات، تعدد الفروع، والمخزون',
      ],
      en: [
        'Interactive Digital Menu with Sizes, Crusts & Custom Add-ons',
        'Scheduled Preparation Engine Timed to Customer Pickup Slot',
        'Real-Time Kitchen Display System (KDS) Ordered by Pickup Time',
        'Pay at Pickup or Local Bank Transfer with Receipt Verification',
        'Manager Operations Dashboard for Orders, Coupons & Stock Toggles',
        'Scoped Extensions: Table QR Ordering, Multi-Branch & Inventory',
      ],
    },
    businessImpact: {
      ar: 'طلبات تصل إلى المطبخ مرتبة بموعدها، فيقلّ الانتظار والأخطاء في نقل الطلب.',
      en: 'Orders reach the kitchen in time order, cutting waiting and mistakes in passing orders along.',
    },
    packages: [
      {
        id: 'starter',
        name: { ar: 'الباقة الأساسية', en: 'Starter' },
        tagline: { ar: 'للمقاهي والمطاعم المستقلة (فرع واحد)', en: 'For single-branch cafes & bistros' },
        priceBadge: { ar: 'تسعير ميسر يبدأ من باقة الإطلاق', en: 'Starting from Launch Tier' },
        features: {
          ar: ['قائمة QR تفاعلية', 'شاشة مطبخ KDS واحدة', 'نقطة بيع سحابية', 'استضافة سحابية مدارة', 'تهيئة النطاق والهوية'],
          en: ['QR Digital Menu', 'Single KDS Display', 'Cloud POS Module', 'Managed Cloud Hosting', 'Custom Branding Setup'],
        },
        idealFor: { ar: 'المشاريع الناشئة والفرع الأول', en: 'New openings & single locations' },
      },
      {
        id: 'business',
        name: { ar: 'باقة الأعمال', en: 'Business' },
        tagline: { ar: 'للمطاعم المزدحمة وفروع متعددة', en: 'For high-volume & multi-branch restaurants' },
        priceBadge: { ar: 'الأكثر طلباً للنمو', en: 'Most Popular for Growth' },
        isPopular: true,
        features: {
          ar: [
            'كافة ميزات الباقة الأساسية',
            'دعم حتى 3 فروع',
            'ربط بوابات الدفع الإلكتروني',
            'تتبع مخزون المكونات والهدر',
            'تقارير مبيعات متقدمة وتصدير مالي',
            'دعم فني وصيانة مستمرة',
          ],
          en: [
            'All Starter Features Included',
            'Up to 3 Branches Supported',
            'Payment Gateway Integration',
            'Ingredient Inventory & Waste Logs',
            'Advanced Sales & Financial Reports',
            'Continuous SLA Support & Backups',
          ],
        },
        idealFor: { ar: 'المطاعم المتوسعة وسلاسل المقاهي', en: 'Growing restaurants and cafe brands' },
      },
      {
        id: 'professional',
        name: { ar: 'باقة المؤسسات', en: 'Enterprise' },
        tagline: { ar: 'للسلاسل الكبرى والمطابخ السحابية', en: 'For large franchises & cloud kitchen hubs' },
        priceBadge: { ar: 'عرض مخصص حسب المتطلبات', en: 'Custom Architecture Quote' },
        features: {
          ar: [
            'فروع غير محدودة',
            'ربط مخصص مع أنظمة ERP والمحاسبة',
            'بوابة ولاء وتطبيق عملاء خاص',
            'خوادم سحابية مخصصة وعزل تام',
            'مهندس صيانة مخصص ودعم عالي الأولوية',
          ],
          en: [
            'Unlimited Branch Support',
            'Custom ERP & Accounting Sync',
            'Custom Loyalty Program & Client App',
            'Dedicated Cloud Infrastructure',
            'Dedicated Engineering Lead & Top-Tier SLA',
          ],
        },
        idealFor: { ar: 'الشركات الكبرى وسلاسل الفرانشايز', en: 'Franchise operators and enterprise groups' },
      },
    ],
    iconName: 'UtensilsCrossed',
    badge: { ar: 'ديمو حي متاح', en: 'Live demo' },
    demoAvailable: true,
    demoUrl: 'https://pizza-demo.novixa.dev/',
    demoLabel: { ar: 'تجربة ديمو المطاعم المباشر (بيتزا نوڤا)', en: 'Try Restaurant Live Demo (Pizza Nova)' },
  },
  {
    id: 'booking-solution',
    slug: 'booking-system',
    name: { ar: 'نظام حجز المواعيد والجدولة الذكية', en: 'Appointment Booking & Scheduling Hub' },
    shortName: { ar: 'حجز المواعيد', en: 'Bookings' },
    tagline: {
      ar: 'حجز فوري للعملاء + دفع العربون + تنبيهات واتساب التلقائية',
      en: 'Real-time calendar booking + deposit lock + automated WhatsApp alerts',
    },
    category: { ar: 'حلول الخدمات والمواعيد', en: 'Service Automation' },
    targetAudience: {
      ar: 'العيادات الطبية، صالونات ومراكز التجميل، الاستشارات المهنية، واستوديوهات التصوير والفعاليات',
      en: 'Medical clinics, beauty salons, professional consulting, photography studios, and event venues',
    },
    problem: {
      ar: 'نسبة عالية لتخلف العملاء عن المواعيد (No-Show)، تداخل الجداول، واستهلاك ساعات طويلة في التنسيق والمراسلة اليدوية عبر الواتساب.',
      en: 'High no-show rates, double bookings, and dozens of lost hours manually chatting on WhatsApp to coordinate time slots.',
    },
    solutionSummary: {
      ar: 'بوابة حجز رقمية تسمح للعميل باختيار الخدمة والموظف والوقت المتاح بدقة، مع دفع عربون إلكتروني وتأكيد الحجز آلياً عبر الواتساب.',
      en: 'Self-service scheduling portal allowing clients to select service, provider, and time slot, with deposit payments and automated reminders.',
    },
    deliveryDays: { ar: 'بعد العرض الموجّه', en: 'After the guided demo' },
    deliveryTimelineBadge: { ar: 'مدة تقديرية تُحدَّد بعد جلسة العرض', en: 'Estimate set after the guided demo' },
    features: {
      ar: [
        'تقويم حجز تفاعلي يمنع تضارب المواعيد نهائياً',
        'ربط دفع العربون أو القيمة كاملة لتأكيد جدية الحجز',
        'إرسال رسائل التذكير وتأكيد الحضور عبر الواتساب آلياً',
        'لوحة تحكم للموظفين لإدارة أوقات العمل والإجازات والخدمات',
        'سجل شامل لبيانات العملاء وتاريخ الزيارات السابقة',
        'دعم الحجوزات الفردية والجماعية وحجز المرافق والغرف',
      ],
      en: [
        'Live Conflict-Free Calendar Slot Allocation',
        'Online Deposit Collection to Eliminate No-Shows',
        'Automated WhatsApp Confirmation & Reminder Broadcasts',
        'Staff Availability, Service Duration & Shift Management',
        'Unified Client History, Notes & Previous Visits Log',
        'Flexible Booking for Individual Staff, Rooms, or Venues',
      ],
    },
    businessImpact: {
      ar: 'جدول بلا تضارب، وتذكير قبل الموعد، ووقت أقل يقضيه موظف الاستقبال على الهاتف.',
      en: 'A schedule without double-bookings, a reminder before each slot, and less reception time spent on the phone.',
    },
    iconName: 'CalendarCheck',
    badge: { ar: 'عرض موجّه', en: 'Guided demo' },
    demoAvailable: false,
  },
  {
    id: 'crm-solution',
    slug: 'crm-system',
    name: { ar: 'نظام إدارة علاقات العملاء والمبيعات (CRM)', en: 'B2B CRM & Sales Pipeline Hub' },
    shortName: { ar: 'المبيعات CRM', en: 'Sales CRM' },
    tagline: {
      ar: 'تتبع الفرص البيعية + إدارة جهات الاتصال + عروض الأسعار والواتساب',
      en: 'Lead pipeline management + customer timelines + quotes & WhatsApp sync',
    },
    category: { ar: 'حلول المبيعات والشركات', en: 'Sales & CRM' },
    targetAudience: {
      ar: 'الشركات التجارية، مكاتب الخدمات، الموزعين، والشركات التي تعتمد على مسارات المبيعات',
      en: 'B2B service firms, distributors, trading companies, and outbound sales teams',
    },
    problem: {
      ar: 'ضياع الفرص البيعية، تشتت المحادثات بين هواتف المناديب، وغياب الرؤية الإدارية عن مراحل إغلاق الصفقات.',
      en: 'Lost leads, scattered client conversations across personal phones, and zero executive visibility into deals.',
    },
    solutionSummary: {
      ar: 'لوحة مركزية تدير رحلة العميل من أول استفسار وحتى إصدار الفاتورة، مع متابعة أداء المناديب وتنبيهات المتابعة التلقائية.',
      en: 'Centralized sales pipeline tracking leads from discovery to quotation, with automated reminders and team activity monitoring.',
    },
    deliveryDays: { ar: 'بعد تحليل النطاق', en: 'After scoping' },
    deliveryTimelineBadge: { ar: 'يُبنى على أساسنا الهندسي — المدة بعد تحليل النطاق', en: 'Built on our foundation — timeline after scoping' },
    features: {
      ar: [
        'لوحة مسارات المبيعات المرئية (Visual Sales Pipeline Kanban)',
        'ملف موحد لكل عميل يتضمن المحادثات والعروض والفواتير',
        'إنشاء عروض الأسعار بصيغة PDF وإرسالها مباشرة عبر الواتساب',
        'توزيع العملاء والفرص تلقائياً على فريق المبيعات',
        'تقارير أداء المناديب ومعدلات التحويل والإيرادات المتوقعة',
        'نظام تنبيهات للمتابعة في المواعيد المحددة لمنع ضياع الصفقات',
      ],
      en: [
        'Visual Deal Pipeline with Drag-and-Drop Stages',
        'Unified Customer Record with Notes, Quotes & Attachments',
        'One-Click PDF Quotation Generator & Direct WhatsApp Dispatch',
        'Automated Lead Assignment & Round-Robin Routing',
        'Sales Rep Performance, Deal Velocity & Forecast Analytics',
        'Follow-Up Reminders Ensuring Zero Deals Fall Through Cracks',
      ],
    },
    businessImpact: {
      ar: 'كل عميل محتمل له مالك ومرحلة وموعد متابعة، فلا تضيع الفرص بين المحادثات.',
      en: 'Every lead has an owner, a stage and a follow-up date, so opportunities stop slipping between chats.',
    },
    iconName: 'Users',
    badge: { ar: 'يُبنى عند الطلب', en: 'Built on request' },
    demoAvailable: false,
  },
  {
    id: 'inventory-solution',
    slug: 'inventory-system',
    name: { ar: 'نظام إدارة المخزون والمستودعات متعددة الفروع', en: 'Multi-Branch Inventory & Stock Engine' },
    shortName: { ar: 'المخزون', en: 'Inventory' },
    tagline: {
      ar: 'تتبع كميات المخزون + قراءة الباركود + أذونات النقل والجرد الدوري',
      en: 'Real-time stock tracking + barcode support + inter-branch transfers & audit logs',
    },
    category: { ar: 'حلول التجارة والمخازن', en: 'Supply Chain & Stock' },
    targetAudience: {
      ar: 'محلات التجزئة، تجار الجملة، الموزعين، وسلاسل المعارض والمستودعات',
      en: 'Retail stores, wholesalers, distributors, and multi-warehouse operators',
    },
    problem: {
      ar: 'فروقات الجرد المستمرة، عدم معرفة الكميات الفعلية بالفروع، وعمليات نقل المواد غير الموثقة في الإكسل.',
      en: 'Stock discrepancies, untracked branch transfers, manual spreadsheet stockouts, and inventory shrinkage.',
    },
    solutionSummary: {
      ar: 'محرك مخزون سحابي لحظي يسجل حركات الإدخال والإخراج والتحويل بين الفروع بدقة الباركود مع تنبيهات عند اقتراب النفاد.',
      en: 'Real-time multi-location inventory engine recording inbound/outbound items, transfers, and barcode scanning with automated reorder alerts.',
    },
    deliveryDays: { ar: 'بعد تحليل النطاق', en: 'After scoping' },
    deliveryTimelineBadge: { ar: 'يُبنى على أساسنا الهندسي — المدة بعد تحليل النطاق', en: 'Built on our foundation — timeline after scoping' },
    features: {
      ar: [
        'مزامنة لحظية للكميات بين جميع الفروع والمستودعات',
        'دعم قراءة وطباعة الباركود والـ SKU لسرعة الاستلام والصرف',
        'أذونات نقل رقمية تتطلب موافقة الفرع المستلم لضبط العهد',
        'تنبيهات تلقائية عند وصول الأصناف للحد الأدنى من المخزون',
        'حساب تكلفة المخزون (FIFO / Weighted Average) وتقارير الأرباح',
        'نظام جرد دوري سريع يقارن الفعلي بالمسجل ويكتشف الفروقات',
      ],
      en: [
        'Real-Time Multi-Warehouse & Branch Stock Synchronization',
        'Barcode / SKU Label Generation and Fast Scanner Support',
        'Digital Inter-Branch Transfer Requests & Receiving Verifications',
        'Automated Reorder Level & Safety Stock Threshold Warnings',
        'Valuation Engines (FIFO / Average Cost) & Profit Margins',
        'Audit & Periodic Stocktaking Module with Discrepancy Heatmaps',
      ],
    },
    businessImpact: {
      ar: 'رصيد مخزون واضح لكل صنف وموقع، وفروقات تُكتشف مبكراً بدل نهاية الشهر.',
      en: 'A clear stock balance per item and location, with variances caught early rather than at month end.',
    },
    iconName: 'PackageCheck',
    badge: { ar: 'يُبنى عند الطلب', en: 'Built on request' },
    demoAvailable: false,
  },
  {
    id: 'clinic-solution',
    slug: 'clinic-system',
    name: { ar: 'نظام إدارة العيادات والمراكز الطبية', en: 'Medical Clinic & Patient Management System' },
    shortName: { ar: 'العيادات الطبية', en: 'Clinics' },
    tagline: {
      ar: 'ملفات المرضى الإلكترونية + جدول الأطباء + الفواتير والتنبيهات',
      en: 'Digital EHR patient records + doctor schedules + billing & care reminders',
    },
    category: { ar: 'حلول الرعاية الصحية', en: 'Healthcare Tech' },
    targetAudience: {
      ar: 'العيادات التخصصية، المجمعات الطبية، عيادات الأسنان، ومراكز العلاج الطبيعي',
      en: 'Specialized polyclinics, dental centers, physiotherapy clinics, and medical practices',
    },
    problem: {
      ar: 'تكدس الملفات الورقية، ضياع التاريخ المرضي، وتأخير مواعيد الانتظار في صالة الاستقبال.',
      en: 'Bulky paper files, scattered medical histories, long patient reception queues, and billing delays.',
    },
    solutionSummary: {
      ar: 'نظام سحابي آمن ومشفر لإدارة ملف المريض الرقمي، التشخيصات، الروشتات، وجدول مواعيد الأطباء مع فوترة سريعة.',
      en: 'Encrypted cloud clinic software managing electronic health records (EHR), prescriptions, doctor schedules, and instant billing.',
    },
    deliveryDays: { ar: 'بعد تحليل النطاق', en: 'After scoping' },
    deliveryTimelineBadge: { ar: 'يُبنى على أساسنا الهندسي — المدة بعد تحليل النطاق', en: 'Built on our foundation — timeline after scoping' },
    features: {
      ar: [
        'سجل طبي إلكتروني موحد للمريض يشمل الفحوصات والتشخيص والوصفات',
        'جدول مواعيد الأطباء الذكي مع أوقات الكشف والاستشارات',
        'إرسال مواعيد المراجعة وتنبيهات الفحوصات للواتساب تلقائياً',
        'نظام الفواتير الطبية وسندات القبض وحسابات الأطباء والعمولات',
        'أرشفة نتائج التحاليل والتقارير الطبية بصيغة آمنة',
        'صلاحيات محكمة تضمن سرية بيانات المرضى وفق المعايير الطبية',
      ],
      en: [
        'Unified Electronic Patient Health Record (EHR) with History',
        'Doctor Shift, Consultation & Appointment Scheduler',
        'Automated WhatsApp Follow-Up & Appointment Confirmations',
        'Medical Invoicing, Insurance Claims & Doctor Commission Tracking',
        'Secure Lab Result & Medical Imaging Attachment Vault',
        'Role-Based Medical Access Ensuring Strict Patient Confidentiality',
      ],
    },
    businessImpact: {
      ar: 'مواعيد منظمة وملف مريض واحد يمكن الرجوع إليه، بدل الدفاتر والملفات المتفرقة.',
      en: 'Organised appointments and one patient file to refer back to, instead of scattered notebooks and folders.',
    },
    iconName: 'HeartPulse',
    badge: { ar: 'يُبنى عند الطلب', en: 'Built on request' },
    demoAvailable: false,
  },
  {
    id: 'school-solution',
    slug: 'school-system',
    name: { ar: 'نظام إدارة المعاهد والمدارس والمراكز التعليمية', en: 'School & Academy Management Hub' },
    shortName: { ar: 'المعاهد والمدارس', en: 'Education' },
    tagline: {
      ar: 'بوابة الطلاب + تسجيل الدورات + تتبع الحضور والرسوم الدراسية',
      en: 'Student portal + course enrollment + attendance & fee tracking',
    },
    category: { ar: 'حلول التعليم والتدريب', en: 'EdTech Solutions' },
    targetAudience: {
      ar: 'المعاهد التدريبية، المراكز التعليمية، المدارس الخاصة، وأكاديميات اللغات',
      en: 'Training institutes, language academies, private schools, and educational centers',
    },
    problem: {
      ar: 'تسجيل الطلاب يدوياً، صعوبة تتبع تحصيل الأقساط والرسوم، وعدم وجود وسيلة سريعة لإشعار أولياء الأمور والطلاب.',
      en: 'Manual student paperwork, messy tuition fee tracking on paper, and lack of automated parent communication.',
    },
    solutionSummary: {
      ar: 'منصة متكاملة تدير تسجيل الطلاب، الجداول الدراسية، الحضور والغياب، الأقساط المالية، وإصدار الشهادات والتقارير.',
      en: 'Unified educational hub managing admissions, class schedules, daily attendance, tuition installments, and certificate issuance.',
    },
    deliveryDays: { ar: 'بعد تحليل النطاق', en: 'After scoping' },
    deliveryTimelineBadge: { ar: 'يُبنى على أساسنا الهندسي — المدة بعد تحليل النطاق', en: 'Built on our foundation — timeline after scoping' },
    features: {
      ar: [
        'بوابة تسجيل وقبول الطلاب إلكترونياً وتوزيعهم على الفصول والقاعات',
        'جدولة الحصص والدورات وتوزيع الكادر التعليمي والمدرسين',
        'تتبع دفع الأقساط والرسوم الدراسية مع إشعارات السداد التلقائية',
        'تسجيل الحضور والغياب اليومي وإرسال إشعارات فورية لأولياء الأمور',
        'إصدار الشهادات وبطاقات الطلاب وتقارير الدرجات',
        'لوحة تحكم إدارية للإيرادات ونسب النجاح والامتلاء للقاعات',
      ],
      en: [
        'Online Student Admissions & Classroom Allocation Module',
        'Course & Lecture Timetable Management for Instructors',
        'Tuition Installment Tracking & Automated Payment Reminders',
        'Daily Attendance Registry with Instant WhatsApp Notifications',
        'Automated Certificate Generation & Grade Card Issuance',
        'Executive Analytics on Enrollment Numbers, Capacity & Revenue',
      ],
    },
    businessImpact: {
      ar: 'سجلات طلاب ورسوم وحضور في مكان واحد، وتقارير لا تحتاج تجميعاً يدوياً.',
      en: 'Student, fee and attendance records in one place, and reports that need no manual compiling.',
    },
    iconName: 'GraduationCap',
    badge: { ar: 'يُبنى عند الطلب', en: 'Built on request' },
    demoAvailable: false,
  },
  {
    id: 'property-solution',
    slug: 'property-system',
    name: { ar: 'نظام إدارة المحافظ والأصول العقارية (Novixa Aqar)', en: 'Real Estate Portfolio & Property Engine' },
    shortName: { ar: 'العقارات (عقار)', en: 'Real Estate' },
    tagline: {
      ar: 'إدارة الوحدات والمجمعات + عقود الإيجار + التحصيل وبوابة الوسطاء',
      en: 'Property unit portfolios + lease contracts + rent collection & broker portal',
    },
    category: { ar: 'حلول العقار والاستثمار', en: 'PropTech Solution' },
    targetAudience: {
      ar: 'شركات التطوير العقاري، مكاتب إدارة الأملاك، الملاك، والمجمعات السكنية والتجارية',
      en: 'Property developers, real estate management offices, and commercial asset managers',
    },
    problem: {
      ar: 'تأخر تحصيل الإيجارات، نسيان مواعيد تجديد العقود، تشتت بيانات المستأجرين، وصعوبة تنظيم عمولات الوسطاء.',
      en: 'Delayed rent collections, missed contract renewals, scattered tenant documents, and unmanaged broker commissions.',
    },
    solutionSummary: {
      ar: 'منصة سحابية متخصصة لإدارة الأصول العقارية، تتبع عقود الإيجار والتحصيل، أرشفة بيانات المستأجرين، وبوابة مخصصة للوسطاء مع تكامل الخرائط.',
      en: 'Enterprise property management platform tracking lease lifecycle, automated rent collection alerts, tenant archives, and broker commission portals.',
    },
    deliveryDays: { ar: 'بعد تحليل النطاق', en: 'After scoping' },
    deliveryTimelineBadge: { ar: 'يُبنى على أساسنا الهندسي — المدة بعد تحليل النطاق', en: 'Built on our foundation — timeline after scoping' },
    features: {
      ar: [
        'إدارة الوحدات السكنية والتجارية وعرض الشواغر على الخرائط التفاعلية',
        'تتبع عقود الإيجار، وتواريخ الدفعات، مع تنبيهات التجديد الآلية',
        'بوابة مخصصة للمستأجرين لمتابعة الإيجارات وتقديم طلبات الصيانة',
        'بوابة الوسطاء العقاريين مع تتبع العمولات والصفقات المحققة',
        'أرشفة إلكترونية كاملة للوثائق وعقود الإيجار وسندات القبض',
        'تقارير الإشغال والعائد الاستثماري على العقارات والمجمعات',
      ],
      en: [
        'Commercial & Residential Unit Catalog with Interactive Map Pins',
        'Lease Lifecycle Tracker with Automated Due Date & Renewal Alerts',
        'Tenant Portal for Digital Rent Receipts & Maintenance Requests',
        'Dedicated Broker Portal with Automated Commission Statements',
        'Digital Document & Lease Vault with Signed Contract Archiving',
        'Occupancy Rates, Yield Calculations & Portfolio Financial Reports',
      ],
    },
    businessImpact: {
      ar: 'العقارات والعقود والطلبات في نظام واحد بصلاحيات واضحة، بدل جداول الإكسل والمحادثات.',
      en: 'Properties, leases and requests in one system with clear permissions, instead of spreadsheets and chat threads.',
    },
    iconName: 'Building2',
    badge: { ar: 'ديمو حي متاح', en: 'Live demo' },
    demoAvailable: true,
    demoUrl: 'https://aqar-landing-page.novixa.dev/ar',
    demoLabel: { ar: 'معاينة نظام عقار والديموهات الحية', en: 'Explore Aqar System & Live Demos' },
  },
  {
    id: 'operations-solution',
    slug: 'operations-hub',
    name: { ar: 'منصة إدارة العمليات والمهام المؤسسية (Operations Hub)', en: 'Central Business Operations Hub' },
    shortName: { ar: 'إدارة العمليات', en: 'Operations' },
    tagline: {
      ar: 'توحيد الفروع والمهام + دورة الموافقات + لوحات القيادة التنفيذية',
      en: 'Multi-branch operations + approval workflows + executive decision dashboards',
    },
    category: { ar: 'حلول الإدارة والتشغيل', en: 'Enterprise Operations' },
    targetAudience: {
      ar: 'الشركات متنامية الحجم، المنشآت الخدمية، والمؤسسات التي تحتاج لتوحيد عملياتها المشتتة',
      en: 'Growing companies, service enterprises, and multi-department organizations',
    },
    problem: {
      ar: 'تشتت العمليات بين جداول الإكسل ومجموعات الواتساب، بطء الحصول على موافقات الإدارة، وغياب البيانات اللحظية.',
      en: 'Fragmented operations across spreadsheets and WhatsApp groups, stalled approvals, and stale business metrics.',
    },
    solutionSummary: {
      ar: 'نظام تشغيل داخلي يوحد المهام الميدانية، طلبات الصرف والموافقات، والتقارير التنفيذية في واجهة واحدة آمنة وسريعة.',
      en: 'A unified operational dashboard connecting field tasks, expense approvals, inter-department requests, and executive KPIs.',
    },
    deliveryDays: { ar: 'بعد تحليل النطاق', en: 'After scoping' },
    deliveryTimelineBadge: { ar: 'يُبنى على أساسنا الهندسي — المدة بعد تحليل النطاق', en: 'Built on our foundation — timeline after scoping' },
    features: {
      ar: [
        'نظام تذاكر ومهام تشغيلية داخلية مع تتبع زمن الإنجاز (SLA)',
        'دورة موافقات رقمية مرنة (طلبات الصرف، الإجازات، المشتريات)',
        'لوحة تحكم تنفيذية تعرض مؤشرات الأداء الحية للشركة',
        'نظام إشعارات ذكي وتنبيهات فورية على الجوال والبريد',
        'سجل تدقيق أمني مشفر لجميع الإجراءات والتعديلات (Audit Log)',
        'إمكانية الربط مع أي أنظمة فرعية حالية عبر الـ API',
      ],
      en: [
        'Internal Operational Ticket Routing with SLA Resolution Tracking',
        'Custom Multi-Stage Approval Flows (Expenses, Leaves, Procurement)',
        'Executive Real-Time KPI Dashboards & Department Performance',
        'Instant Mobile & Email Notification Dispatch',
        'Encrypted Audit Logs for Strict Operational Accountability',
        'Modular REST API Hooks for Seamless Legacy Software Sync',
      ],
    },
    businessImpact: {
      ar: 'طلبات وموافقات لها مسار ومسؤول وسجل، فيعرف الجميع أين يقف كل طلب.',
      en: 'Requests and approvals with a defined path, an owner and an audit trail, so everyone knows where each request stands.',
    },
    iconName: 'ShieldCheck',
    badge: { ar: 'يُبنى عند الطلب', en: 'Built on request' },
    demoAvailable: false,
  },
];

/**
 * 4 Dedicated Products with Honest Statuses
 */
export const PRODUCTS: Product[] = [
  {
    id: 'aqar',
    slug: 'aqar',
    name: { ar: 'Novixa Aqar (نوڤيكسا عقار)', en: 'Novixa Aqar' },
    tagline: {
      ar: 'نظّم أعمالك العقارية، وأدر العقارات والفريق والطلبات من مكان واحد ضمن نظام قابل للتخصيص',
      en: 'Organize your real estate operations, properties, team, and requests in one configurable platform',
    },
    title: {
      ar: 'نظام رقمي متكامل لإدارة وعرض الأعمال العقارية وإدارة الأملاك وبوابات الوسطاء',
      en: 'Enterprise Real Estate Operations, Property Management & Broker Ecosystem',
    },
    description: {
      ar: 'نوڤيكسا عقار ليس مجرد موقع إعلانات مبوبة؛ بل نظام تشغيلي متكامل قابل للتخصيص موجّه للمكاتب والشركات العقارية والوسطاء ومديري الأملاك والمطورين، لتوحيد عرض العقارات وتنظيم الأدوار والصلاحيات ومتابعة طلبات المعاينة والصيانة ضمن تجربة عربية/إنجليزية أصيلة.',
      en: 'Novixa Aqar is not a generic listing board; it is a configurable operational engine for real estate agencies, brokerages, property managers, and developers—unifying property portfolios, role-based operations, viewing coordination, and maintenance workflows in an authentic bilingual (RTL-first) architecture.',
    },
    status: 'AVAILABLE',
    category: { ar: 'حلول العقار والاستثمار وإدارة الأملاك', en: 'PropTech & Property Management Engine' },
    cta: {
      heading: {
        ar: 'جاهز لتشغيل مكتبك العقاري على عقار بهويتك؟',
        en: 'Ready to run your real estate office on Aqar, under your own brand?',
      },
      body: {
        ar: 'جرّب النسختين التجريبيتين أولاً، ثم تواصل معنا لنحدد الباقة والأدوار التي تحتاجها ونطاق التهيئة قبل أي التزام.',
        en: 'Try the two public demos first, then talk to us to settle the package, the roles you need and the setup scope before you commit.',
      },
    },
    rolesHeading: {
      title: {
        ar: '8 لوحات تشغيل حسب الدور + بوابة عامة للجمهور',
        en: '8 role dashboards + a public portal',
      },
      intro: {
        ar: 'كل دور يدخل لوحة مستقلة بصلاحياته فقط، والزائر يتصفح البوابة العامة دون حساب. هذه هي اللوحات الفعلية في الشيفرة:',
        en: 'Each role signs in to its own dashboard with only its permissions; visitors browse the public portal without an account. These are the panels that exist in the code:',
      },
    },
    targetAudience: {
      ar: 'المكاتب والشركات العقارية، شركات الوساطة ذات الفرق المتعددة، مديرو الأملاك والوحدات المؤجرة، والمطورون العقاريون',
      en: 'Real estate agencies, multi-broker commercial brokerages, property asset managers, and real estate developers',
    },
    problemSolved: {
      ar: 'تشتت العقارات والاستفسارات بين ملفات إكسل ومحادثات واتساب متعددة، غياب الصلاحيات المنظمة بين موظفي المكتب والوسطاء، وتأخر متابعة طلبات المعاينة والصيانة.',
      en: 'Property records and leads scattered across spreadsheets and WhatsApp threads, lack of role permissions across agents, and uncoordinated viewing schedules.',
    },
    businessValue: {
      ar: 'تنظيم البيانات العقارية، توحيد قنوات العرض، توزيع الصلاحيات التشغيلية، وتسهيل المتابعة الميدانية دون تعقيد.',
      en: 'Unified property cataloging, disciplined role governance, streamlined viewing follow-ups, and frictionless operational control.',
    },
    features: {
      ar: [
        'إدارة العقارات والوحدات السكنية والتجارية والمخططات والصور ومحددات الموقع الجغرافي',
        'محرك بحث وتصفية متقدم حسب المدينة والحي والنوع والنطاق السعري والغرض (بيع/إيجار)',
        'لوحة مستقلة لكل دور تشغيلي (8 لوحات: الإدارة، الموظفون، الوكلاء، البائعون، الملاك، المشترون، المستأجرون، المقاولون) إضافة إلى البوابة العامة',
        'إدارة طلبات المعاينة الميدانية والحجوزات ومسارات التواصل المباشر مع العملاء',
        'نظام متابعة طلبات الصيانة وتتبع المقاولين وتحديث حالات الإنجاز',
        'أرشفة إلكترونية كاملة للوثائق وعقود الإيجار وسجلات الوحدات وسندات القبض',
      ],
      en: [
        'Commercial and residential unit catalog with multimedia, floorplans, and map coordinates',
        'Advanced search and filtering by city, district, property type, price range, and intent (buy/rent)',
        'A separate dashboard for each of 8 roles (admin, staff, agent, seller, landlord, buyer, tenant, contractor) plus the public portal',
        'Viewing appointment scheduling and structured lead qualification workflows',
        'Maintenance ticketing system with contractor dispatch and completion logs',
        'Digital document archive for lease contracts, title deeds, and payment vouchers',
      ],
    },
    targetIndustries: {
      ar: ['المكاتب والشركات العقارية', 'شركات الوساطة العقارية', 'شركات إدارة الأملاك والمجمعات', 'شركات التطوير العقاري والمستثمرون'],
      en: ['Real Estate Agencies', 'Commercial Brokerages', 'Property Management Companies', 'Real Estate Developers'],
    },
    metrics: [
      { label: { ar: 'تنظيم الصلاحيات', en: 'Role Governance' }, value: { ar: '8 لوحات حسب الدور + بوابة عامة', en: '8 role dashboards + public portal' } },
      { label: { ar: 'الواجهات واللغات', en: 'Architecture' }, value: { ar: 'عربية وإنجليزية RTL / LTR', en: 'Bilingual RTL / LTR' } },
    ],
    deploymentOptions: {
      ar: [
        'استضافة سحابية مدارة بالكامل من نوڤيكسا مع نسخ احتياطي ومراقبة مستمرة',
        'أو ترخيص الشيفرة المصدرية ونشر مخصص على خوادمك السحابية الخاصة (Single-Tenant)',
      ],
      en: [
        'Fully managed Novixa cloud hosting with automated backups and monitoring',
        'Or proprietary license deployment on your private cloud infrastructure (Single-Tenant)',
      ],
    },
    customizationOptions: {
      ar: [
        'تهيئة العلامة التجارية والشعار والألوان وهوية المنشأة بالكامل',
        'تخصيص نماذج العقود والاتفاقيات وسندات القبض ومسارات الموافقة',
        'ربط النطاق الخاص للشركة (Domain Name) وإعداد خوادم البريد الإلكتروني',
      ],
      en: [
        'Custom domain setup, visual branding, logo, and company typography',
        'Custom lease templates, receipts, and workflow approval paths',
        'Email routing, notification preferences, and regional localization',
      ],
    },
    supportIncluded: {
      ar: [
        'جلسات تدريب وتأهيل لفريق العمل وموظفي المكتب والوسطاء',
        'دعم فني هندسي مستمر وتحديثات أمنية دورية',
        'توثيق تشغيلي وإداري مفصل لكافة وظائف النظام',
      ],
      en: [
        'Staff onboarding and operational training for office personnel and brokers',
        'Continuous technical SLA support and security updates',
        'Comprehensive operational runbooks and role documentation',
      ],
    },
    screenshots: [
      {
        src: '/images/products/screens/aqar-demo.jpg',
        url: 'https://aqar-demo.novixa.dev/',
        alt: {
          ar: 'الصفحة الرئيسية لنسخة عقار التجريبية: بحث عن العقارات حسب النوع والغرض، وعقارات مميزة للبيع',
          en: 'Aqar demo home page: property search by type and purpose, and featured properties for sale',
        },
        capturedAt: '2026-11-21',
      },
      {
        src: '/images/products/screens/aqar-demo2.jpg',
        url: 'https://aqar-demo2.novixa.dev/',
        alt: {
          ar: 'نسخة عقار الثانية بهوية مختلفة («رسو»): الأساس نفسه بعلامة تجارية أخرى',
          en: 'The second Aqar demo under a different brand (Ruso): the same platform, another identity',
        },
        capturedAt: '2026-11-21',
      },
    ],
    demoUrl: 'https://aqar-landing-page.novixa.dev/ar',
    demoLabel: { ar: 'معاينة صفحة العرض والمنصة الحية', en: 'Explore Live Demo & Platform' },
    demoLinks: [
      {
        label: { ar: 'صفحة العرض والتعريف بنظام عقار (عربي)', en: 'Novixa Aqar Overview & Landing Page (AR)' },
        url: 'https://aqar-landing-page.novixa.dev/ar',
      },
      {
        label: { ar: 'صفحة العرض والتعريف بنظام عقار (إنجليزي)', en: 'Novixa Aqar Overview & Landing Page (EN)' },
        url: 'https://aqar-landing-page.novixa.dev/en',
      },
      {
        label: { ar: 'بوابة عقارات اليمن — دار حضرموت العقارية (ديمو تفاعلي)', en: 'Yemen Real Estate Portal — Hadramout Demo' },
        url: 'https://aqar-demo.novixa.dev/',
      },
      {
        label: { ar: 'بوابة رسو العقارية للمشاريع الفاخرة (ديمو حي)', en: 'Ruso Luxury Real Estate (Interactive Demo)' },
        url: 'https://aqar-demo2.novixa.dev/',
      },
    ],
    roles: [
      {
        title: { ar: 'الإدارة', en: 'Admin' },
        badge: { ar: 'تحكم كامل', en: 'Full control' },
        description: {
          ar: 'لوحة المالك ومدير النظام: الحسابات والأدوار والصلاحيات، تصنيفات المدن والأحياء وأنواع العقارات، مراجعة الإعلانات قبل نشرها، والمحتوى العام.',
          en: 'For the owner and system administrator: accounts, roles and permissions, city/district and property-type taxonomy, listing moderation before publication, and public content.',
        },
        capabilities: {
          ar: ['إنشاء الحسابات وتعيين الأدوار والصلاحيات', 'مراجعة الإعلانات واعتمادها أو رفضها', 'ضبط التصنيفات والصفحات العامة ونماذج التواصل'],
          en: ['Create accounts and assign roles and permissions', 'Review, approve or reject listings', 'Configure taxonomy, public pages and contact forms'],
        },
      },
      {
        title: { ar: 'موظفو المكتب', en: 'Staff' },
        badge: { ar: 'العمل اليومي', en: 'Daily operations' },
        description: {
          ar: 'إدخال العقارات والوحدات وتحديثها، أرشفة العقود والوثائق، ومتابعة طلبات المعاينة والعملاء.',
          en: 'Entering and updating properties and units, archiving contracts and documents, and following up viewing requests and clients.',
        },
        capabilities: {
          ar: ['إدخال العقارات مع الصور والتفاصيل', 'أرشفة عقود الإيجار والوثائق', 'تأكيد طلبات المعاينة ومتابعتها'],
          en: ['Register properties with photos and details', 'Archive lease contracts and documents', 'Confirm and follow up viewing requests'],
        },
      },
      {
        title: { ar: 'الوكيل العقاري', en: 'Agent' },
        badge: { ar: 'المبيعات', en: 'Sales' },
        description: {
          ar: 'يرى العقارات المسندة إليه، ويتابع الاستفسارات الواردة عليها ومراحل الصفقات.',
          en: 'Sees the properties assigned to them and follows the inquiries and deal stages attached to them.',
        },
        capabilities: {
          ar: ['الوصول إلى العقارات المسندة', 'متابعة الاستفسارات الخاصة بعروضه', 'تتبع مراحل الصفقات'],
          en: ['Access assigned listings', 'Handle inquiries on own listings', 'Track deal stages'],
        },
      },
      {
        title: { ar: 'البائع', en: 'Seller' },
        badge: { ar: 'عقارات للبيع', en: 'For sale' },
        description: {
          ar: 'يعرض عقاره للبيع ويتابع حالته والعروض المقدمة عليه.',
          en: 'Lists a property for sale and follows its status and the offers made on it.',
        },
        capabilities: {
          ar: ['متابعة حالة العقار المعروض', 'مراجعة عروض الشراء'],
          en: ['Follow the listing status', 'Review purchase offers'],
        },
      },
      {
        title: { ar: 'المالك (المؤجِّر)', en: 'Landlord' },
        badge: { ar: 'الأملاك المؤجرة', en: 'Rentals' },
        description: {
          ar: 'يتابع وحداته المؤجرة وعقودها وطلبات الصيانة عليها.',
          en: 'Follows their rented units, the leases on them and the maintenance requests raised against them.',
        },
        capabilities: {
          ar: ['متابعة الوحدات والعقود', 'الاطلاع على طلبات الصيانة'],
          en: ['Follow units and leases', 'See maintenance requests'],
        },
      },
      {
        title: { ar: 'المشتري', en: 'Buyer' },
        badge: { ar: 'البحث والشراء', en: 'Buying' },
        description: {
          ar: 'يحفظ العقارات التي تهمه، ويطلب المعاينة، ويتابع طلباته.',
          en: 'Saves properties of interest, requests viewings and follows their requests.',
        },
        capabilities: {
          ar: ['طلب معاينة ميدانية', 'متابعة الطلبات المقدمة'],
          en: ['Request an on-site viewing', 'Follow submitted requests'],
        },
      },
      {
        title: { ar: 'المستأجر', en: 'Tenant' },
        badge: { ar: 'الإيجار', en: 'Renting' },
        description: {
          ar: 'يرى عقد إيجاره ويقدّم طلبات الصيانة ويتابع حالتها.',
          en: 'Sees their lease, submits maintenance requests and follows their status.',
        },
        capabilities: {
          ar: ['الاطلاع على عقد الإيجار', 'تقديم طلب صيانة ومتابعته'],
          en: ['View the lease', 'Submit and track a maintenance request'],
        },
      },
      {
        title: { ar: 'المقاول / الصيانة', en: 'Contractor' },
        badge: { ar: 'الصيانة', en: 'Maintenance' },
        description: {
          ar: 'يستقبل أعمال الصيانة المسندة إليه ويحدّث حالتها حتى الإنجاز.',
          en: 'Receives the maintenance jobs assigned to them and updates their status through to completion.',
        },
        capabilities: {
          ar: ['استعراض الأعمال المسندة', 'تحديث مراحل العمل حتى الإنجاز'],
          en: ['See assigned jobs', 'Update job progress to completion'],
        },
      },
    ],
    pricingTiers: [
      {
        name: { ar: 'باقة الانطلاق (Launch)', en: 'Launch Tier' },
        priceBadge: { ar: 'تبدأ من 500$ USD', en: 'Starting at $500 USD' },
        tagline: { ar: 'للمكاتب العقارية المستقلة والفرق الناشئة', en: 'For independent agencies & boutique offices' },
        idealFor: { ar: 'مكتب عقاري يبحث عن حضور رقمي منظم وإدارة مركزية للعقارات', en: 'Boutique offices requiring unified listing catalog & core role access' },
        features: {
          ar: [
            'البوابة العامة لعرض العقارات بهوية المنشأة',
            'إدارة كاملة للعقارات والوحدات والصور والتفاصيل',
            'محرك بحث وفلترة جغرافية متقدم',
            'إدارة المستخدمين والصلاحيات الأساسية',
            'نماذج استقبال طلبات المعاينة والتواصل',
            'تهيئة النطاق الخاص والاستضافة السحابية',
          ],
          en: [
            'Branded public property showcase portal',
            'Complete listing catalog with multimedia & details',
            'Advanced search & geographic filtering',
            'User management & fundamental role access',
            'Direct viewing request & lead capture forms',
            'Custom domain configuration & cloud deployment',
          ],
        },
      },
      {
        name: { ar: 'باقة الأعمال (Business)', en: 'Business Tier' },
        priceBadge: { ar: 'نحو 900$ USD', en: 'Around $900 USD' },
        tagline: { ar: 'لشركات الوساطة العقارية والفرق المتنامية', en: 'For growing brokerages & multi-agent teams' },
        idealFor: { ar: 'شركات الوساطة العقارية التي تحتاج بوابات وكلاء ومسارات متابعة', en: 'Brokerage firms needing dedicated agent portals & lead routing' },
        isPopular: true,
        features: {
          ar: [
            'كافة ميزات باقة الانطلاق',
            'بوابات مخصصة للمسوقين والوكلاء العقاريين',
            'مسارات إدارة وتأهيل طلبات المعاينة والحجوزات',
            'أرشفة العقود وسندات القبض إلكترونياً',
            'تخصيص أوسع للحقول العقارية والنماذج',
            'جلسات تدريب وتأهيل لفريق العمل',
          ],
          en: [
            'Everything in Launch Tier',
            'Dedicated Broker & Agent Portals',
            'Viewing schedule coordination & lead assignment',
            'Digital lease & receipt archiving vault',
            'Custom property attributes & contact templates',
            'Team onboarding & staff training sessions',
          ],
        },
      },
      {
        name: { ar: 'الباقة الاحترافية (Professional)', en: 'Professional Tier' },
        priceBadge: { ar: 'نحو 1,500$ USD', en: 'Around $1,500 USD' },
        tagline: { ar: 'لشركات إدارة الأملاك والمحافظ المتوسطة', en: 'For property management firms & medium portfolios' },
        idealFor: { ar: 'إدارة المجمعات السكنية والتجارية والمحافظ المؤجرة', en: 'Commercial portfolios, residential towers & lease operations' },
        features: {
          ar: [
            'كافة ميزات باقة الأعمال',
            'تفعيل لوحات الأدوار الثماني كاملة',
            'بوابة الملاك والمستأجرين وبوابة فرق الصيانة',
            'إدارة تذاكر الصيانة والبلاغات الفنية ومتابعة الإنجاز',
            'تقارير الإشغال والعائد الاستثماري على العقارات',
            'دعم فني هندسي مستمر مع نسخ احتياطي دوري',
          ],
          en: [
            'Everything in Business Tier',
            'All 8 role dashboards activated',
            'Owner, Tenant, and Contractor maintenance portals',
            'Maintenance ticketing system & dispatch tracking',
            'Occupancy analytics & portfolio reporting',
            'Dedicated engineering SLA & automated backups',
          ],
        },
      },
      {
        name: { ar: 'باقة المؤسسات (Enterprise)', en: 'Enterprise Tier' },
        priceBadge: { ar: 'نحو 2,500$ USD', en: 'Around $2,500 USD' },
        tagline: { ar: 'لشركات التطوير العقاري الكبرى وإدارة الأصول', en: 'For large real estate developers & asset groups' },
        idealFor: { ar: 'المطورون العقاريون والمشاريع المتعددة ذات الحجم الكبير', en: 'Large developers, multi-city developments & master planners' },
        features: {
          ar: [
            'كافة ميزات الباقة الاحترافية',
            'نشر على بنية تحتية سحابية خاصة معزولة بالكامل',
            'دعم الفروع المتعددة والمشاريع التطويرية المستقلة',
            'خطة إطلاق وإشراف ميداني وتدريب مكثف',
            'أولوية الدعم الهندسي المباشر وتحديثات متقدمة',
            'تخصيص معماري متقدم وفق متطلبات المنشأة',
          ],
          en: [
            'Everything in Professional Tier',
            'Private isolated cloud infrastructure deployment',
            'Multi-branch & multi-development master management',
            'End-to-end go-live supervision & executive training',
            'Priority direct engineering SLA & roadmap updates',
            'Bespoke architectural configurations & data migrations',
          ],
        },
      },
      {
        name: { ar: 'التطوير المخصص (Custom)', en: 'Custom Engineering' },
        priceBadge: { ar: '4,000$ فأكثر', en: 'Starting at $4,000+ USD' },
        tagline: { ar: 'لهندسة منصات عقارية مخصصة وتكاملات خاصة', en: 'For bespoke PropTech architectures & proprietary platforms' },
        idealFor: { ar: 'المؤسسات ذات المتطلبات البرمجية الفريدة بعد تحليل مكتوب', en: 'Enterprises requiring proprietary codebases and custom integrations' },
        features: {
          ar: [
            'كود مصدري مخصص بالكامل وفق كراسة مواصفات مستقلة',
            'دراسة وتنفيذ تكاملات الواجهات البرمجية (APIs) المخصصة',
            'معمارية برمجية مفصلة على مقاس نموذج العمل المعقد',
            'إشراف استشاري ومعماري مباشر طوال دورة المشروع',
          ],
          en: [
            '100% proprietary bespoke codebase to exact PRD specifications',
            'Custom API integration engineering and data pipelines',
            'Architectural blueprint tailored to proprietary business models',
            'Direct senior software architect leadership throughout lifecycle',
          ],
        },
      },
    ],
    saasTiers: [
      {
        name: { ar: 'الاشتراك الأساسي (Starter)', en: 'Starter SaaS' },
        priceBadge: { ar: 'من 100 ر.س / شهرياً', en: 'From 100 SAR / month' },
        tagline: { ar: 'للمكاتب الناشئة بنظام الاستضافة المدارة', en: 'For new agencies on managed cloud' },
        idealFor: { ar: 'مكتب عقاري يرغب في البدء باشتراك شهري ميسر', en: 'New agency seeking low upfront commitment' },
        features: {
          ar: ['بوابة عقارات سحابية', 'إدارة المستخدمين الأساسية', 'استضافة وتحديثات مدارة'],
          en: ['Managed cloud property portal', 'Core user management', 'Managed hosting & patches'],
        },
      },
      {
        name: { ar: 'الاشتراك القياسي (Standard)', en: 'Standard SaaS' },
        priceBadge: { ar: '250 – 400 ر.س / شهرياً', en: '250 – 400 SAR / month' },
        tagline: { ar: 'للمكاتب النشطة مع بوابات الوكلاء', en: 'For active offices with broker portals' },
        idealFor: { ar: 'فرق العمل المتنامية التي تحتاج بوابات وكلاء', en: 'Growing teams needing broker routing' },
        isPopular: true,
        features: {
          ar: ['كافة ميزات الباقة الأساسية', 'بوابات الوكلاء ومتابعة الحجوزات', 'أرشفة العقود وسندات القبض'],
          en: ['Everything in Starter', 'Broker portals & viewing routing', 'Lease & voucher digital vault'],
        },
      },
      {
        name: { ar: 'اشتراك الأعمال (Business)', en: 'Business SaaS' },
        priceBadge: { ar: '500 – 900 ر.س / شهرياً', en: '500 – 900 SAR / month' },
        tagline: { ar: 'للشركات المتوسطة مع تفعيل كافة الأدوار', en: 'For multi-role operations & portfolios' },
        idealFor: { ar: 'إدارة الأملاك والمحافظ المؤجرة المتعددة', en: 'Multi-property asset managers' },
        features: {
          ar: ['تفعيل لوحات الأدوار الثماني كاملة', 'إدارة تذاكر الصيانة والبلاغات', 'دعم فني متقدم ونسخ احتياطي يومي'],
          en: ['All 8 role dashboards unlocked', 'Maintenance ticketing & dispatch', 'Advanced support & daily backups'],
        },
      },
    ],
    transparencyPrinciples: {
      title: {
        ar: 'مبادئ الشفافية والحدود الهندسية للمنتج',
        en: 'Engineering Boundaries & Transparency Commitments',
      },
      points: {
        ar: [
          'المنظومة أصل تنظيمي وتشغيلي عملي؛ ولا نطلق ادعاءات مضللة بضمان زيادة المبيعات بذاتها، إذ تتوقف النتائج على جودة البيانات العقارية، ونشاط التسويق، والمتابعة البشرية لفريقك.',
          'لا نروّج لتكاملات حكومية أو بنكية مغلقة مسبقاً (كـ إيجار، أو الفوترة الإلكترونية، أو بوابات الدفع المحلية المقيدة) إلا بعد دراسة المتطلبات وتوثيقها واختبارها في نطاق مشروع مستقل.',
          'البيانات المعروضة في بيئات الديمو الحية هي بيانات استرشادية وتوضيحية لفحص تدفق الواجهات والأدوار وليست بيانات منشأة تجارية حقيقية.',
          'يمتلك العميل بياناته العقارية وبيانات مستخدميه بالكامل، مع ضمان تصدير واسترجاع البيانات وفق العقد المبرم دون أي احتكار تقني.',
        ],
        en: [
          'Novixa Aqar is an operational and organizational asset; we make no misleading claims of guaranteed sales spikes, as commercial outcomes rely on listing accuracy, marketing drive, and human team follow-ups.',
          'We do not advertise pre-packaged closed government or banking integrations (such as Ejari, regional e-invoicing, or specific restricted payment gateways) unless explicitly scoped, tested, and contracted.',
          'Data presented in our public live demos represents illustrative sandbox entries for UI and operational evaluation, not real commercial tenant disclosures.',
          'You retain full, uncompromised ownership of your property, lease, and tenant records, with complete data export and retrieval guarantees in your agreement.',
        ],
      },
    },
    faqs: [
      {
        question: {
          ar: 'هل Novixa Aqar مجرد موقع إعلانات مبوبة؟',
          en: 'Is Novixa Aqar merely a property listing classifieds website?',
        },
        answer: {
          ar: 'لا؛ نوڤيكسا عقار نظام تشغيلي متكامل يجمع بين البوابة العامة للجمهور و8 لوحات تشغيل حسب الدور (الإدارة، الموظفون، الوكلاء، البائعون، الملاك، المشترون، المستأجرون، المقاولون)، بالإضافة إلى إدارة طلبات المعاينة وأرشفة العقود وسندات القبض.',
          en: 'No; Novixa Aqar is a complete operational management system that unifies a public-facing portal with 8 role dashboards (admin, staff, agent, seller, landlord, buyer, tenant, contractor), viewing coordination, and lease record vaults.',
        },
      },
      {
        question: {
          ar: 'هل يمكن تهيئة النظام بالكامل بهوية ونطاق شركتنا؟',
          en: 'Can the system be fully branded with our company domain and identity?',
        },
        answer: {
          ar: 'نعم، يشمل العرض ربط النطاق الخاص بشركتك (Domain)، وضبط الشعار، والألوان، ونماذج العقود والتواصل، ليظهر النظام كمنصة ملكية مستقلة باسم شركتك.',
          en: 'Yes, every tier includes configuring your proprietary domain, company logo, visual palette, and customized document templates to operate as your own independent asset.',
        },
      },
      {
        question: {
          ar: 'كيف تتم استضافة النظام وحماية البيانات؟',
          en: 'How is the platform hosted and how is data protected?',
        },
        answer: {
          ar: 'نوفر خيارين: استضافة سحابية مدارة بالكامل من نوڤيكسا مع نسخ احتياطي يومي ومراقبة مستمرة، أو ترخيص الشيفرة البرمجية ونشرها على خوادمك السحابية الخاصة (Single-Tenant) لعزل تام لبياناتك.',
          en: 'We provide two models: fully managed Novixa cloud hosting with automated daily backups and monitoring, or licensing the codebase for private single-tenant deployment on your own cloud servers.',
        },
      },
      {
        question: {
          ar: 'هل يدعم النظام اللغتين العربية والإنجليزية؟',
          en: 'Does the platform support both Arabic and English natively?',
        },
        answer: {
          ar: 'نعم، النظام مصمم أصلاً بمعمارية تدعم العربية (RTL-First) والإنجليزية (LTR)، بما يشمل بوابات البحث، لوحات التحكم، ونماذج الطلبات.',
          en: 'Yes, the system is architected natively with full bilingual support—RTL-first for Arabic and LTR for English across public portals and administrative dashboards.',
        },
      },
      {
        question: {
          ar: 'ما هي الخطوات للبدء وتجربة النظام؟',
          en: 'What are the steps to get started and evaluate the system?',
        },
        answer: {
          ar: 'يمكنك تجربة الروابط الحية المباشرة المتاحة فوراً (صفحة الهبوط وبوابات الديمو)، ثم التواصل معنا لترتيب جولة تعريفية مدتها 15 دقيقة لتحديد النطاق المناسب لشركتك وتقديم عرض سعر تفصيلي.',
          en: 'You can explore our live demos immediately, then contact our engineering team to schedule a focused 15-minute walkthrough to determine your requirements and receive a formal transparent quote.',
        },
      },
    ],
    accentColor: '#0D9488',
    iconName: 'Building2',
  },  {
    id: 'restaurant',
    slug: 'restaurant',
    name: { ar: 'Novixa Restaurant', en: 'Novixa Restaurant' },
    tagline: {
      ar: 'طلب مسبق واستلام دون انتظار، وشاشة مطبخ، وأدوات مدير — لمطعمك على الويب',
      en: 'Order ahead, pick up without waiting, a kitchen display and manager tools — your restaurant on the web',
    },
    title: {
      ar: 'نظام الطلب والتشغيل للمطاعم على الويب: قائمة رقمية، طلب مسبق، وشاشة مطبخ',
      en: 'Web ordering and operations for restaurants: digital menu, order-ahead and a kitchen display',
    },
    description: {
      ar: 'منصة ويب للمطاعم والمقاهي: يتصفح الزبون القائمة ويخصّص طلبه ويحدد موعد الاستلام، فيصل الطلب إلى شاشة المطبخ ويُحضَّر في الوقت المناسب، ويتابع المدير الطلبات والقائمة والقسائم من لوحته. يُهيّأ لكل مطعم بهويته ونطاقه.',
      en: 'A web platform for restaurants and cafes: the customer browses the menu, customises the order and picks a collection time; the order lands on the kitchen display and is prepared on time, while the manager runs orders, menu and coupons from a dashboard. Set up per restaurant under its own brand and domain.',
    },
    status: 'AVAILABLE',
    category: { ar: 'حلول الضيافة والمطاعم', en: 'Hospitality Tech' },
    cta: {
      heading: {
        ar: 'تريد طلباً مسبقاً وشاشة مطبخ لمطعمك؟',
        en: 'Want order-ahead and a kitchen display for your restaurant?',
      },
      body: {
        ar: 'جرّب مطعم «بيتزا نوڤا» التجريبي كزبون، ثم أخبرنا عن قائمتك وطريقة الدفع والاستلام لديك لنحدد ما يُهيّأ جاهزاً وما يحتاج تطويراً.',
        en: 'Try the “Pizza Nova” sample restaurant as a customer, then tell us about your menu, payment and pickup flow so we can scope what is configured and what needs building.',
      },
    },
    targetAudience: {
      ar: 'المطاعم والمقاهي ومطابخ الوجبات السريعة التي تريد استقبال الطلبات مسبقاً من الويب',
      en: 'Restaurants, cafes and quick-service kitchens that want to take orders ahead on the web',
    },
    problemSolved: {
      ar: 'طلبات متفرقة عبر الهاتف والواتساب، وطوابير عند الاستلام، ومطبخ لا يعرف متى سيصل الزبون.',
      en: 'Orders scattered across phone calls and WhatsApp, queues at pickup, and a kitchen that does not know when the customer will arrive.',
    },
    businessValue: {
      ar: 'طلبات منظمة بموعد استلام محدد، فيُحضَّر الطلب في وقته ويقلّ الانتظار والأخطاء في نقل الطلب.',
      en: 'Structured orders with a set collection time, so food is prepared on time and there is less waiting and fewer transcription mistakes.',
    },
    features: {
      ar: [
        'قائمة رقمية تفاعلية مع خيارات الأحجام والعجائن والإضافات لكل صنف',
        'محرك تحضير مجدول حسب موعد الاستلام، ليبدأ التجهيز في الوقت المناسب ويصل الطلب ساخناً',
        'تعريف الزبون برقم الهاتف دون تسجيل معقد مع سجل طلبات ومكافآت ولاء',
        'الدفع نقداً عند الاستلام أو عبر الحوالات والمحافظ المحلية مع رفع إشعار التحويل وتأكيده',
        'شاشة مطبخ لحظية (KDS) بـ 4 مراحل لمتابعة الطلبات حسب الموعد والأولوية',
        'تتبّع حالة الطلب للزبون، ولوحة مدير للطلبات والقائمة والقسائم والإيقاف الطارئ',
      ],
      en: [
        'Digital menu with size, crust, and custom add-on options per item',
        'Scheduled preparation engine timed to customer pickup slot so orders arrive hot',
        'Frictionless phone-number customer lookup with order history and loyalty rewards',
        'Cash on pickup or local bank/wallet transfer with receipt upload and cashier verification',
        'Real-time 4-stage Kitchen Display System (KDS) ordered by pickup time and urgency',
        'Live order tracking for customers and a manager hub for menu, coupons, and emergency pause',
      ],
    },
    targetIndustries: {
      ar: ['المطاعم', 'المقاهي', 'الوجبات السريعة', 'المخابز والحلويات'],
      en: ['Restaurants', 'Cafes', 'Quick Service', 'Bakeries & Desserts'],
    },
    metrics: [
      { label: { ar: 'مسار الطلب', en: 'Order flow' }, value: { ar: 'من الزبون إلى شاشة المطبخ مباشرة', en: 'Customer to kitchen display, directly' } },
      { label: { ar: 'الاستلام', en: 'Pickup' }, value: { ar: 'موعد يحدده الزبون مسبقاً', en: 'A time the customer picks in advance' } },
    ],
    deploymentOptions: {
      ar: ['استضافة مدارة من نوڤيكسا على نطاق مطعمك', 'تعدد الفروع ونقاط البيع والمخزون: تُدرس كتطوير إضافي حسب الحاجة'],
      en: ['Managed hosting by Novixa on your restaurant’s domain', 'Multi-branch, POS and inventory: scoped as additional development when needed'],
    },
    customizationOptions: {
      ar: ['القائمة والهوية والألوان', 'طرق الدفع والاستلام المعتمدة لديك'],
      en: ['Menu, branding and colours', 'The payment and pickup methods you accept'],
    },
    supportIncluded: {
      ar: ['تدريب طاقم الاستقبال والمطبخ', 'دعم فني وتحديثات حسب اتفاقية الخدمة'],
      en: ['Training for front-of-house and kitchen staff', 'Technical support and updates under the service agreement'],
    },
    screenshots: [
      {
        src: '/images/products/screens/restaurant-pizza-demo.jpg',
        url: 'https://pizza-demo.novixa.dev/',
        alt: {
          ar: 'مطعم «بيتزا نوڤا» التجريبي: القائمة وخيار الاستلام من الفرع أو التوصيل ووقت التجهيز',
          en: 'The Pizza Nova sample restaurant: menu entry, pickup or delivery choice and preparation time',
        },
        capturedAt: '2026-11-21',
      },
    ],
    demoUrl: 'https://pizza-demo.novixa.dev/',
    demoLabel: { ar: 'جرّب المطعم التجريبي (بيتزا نوڤا)', en: 'Try the sample restaurant (Pizza Nova)' },
    demoLinks: [
      {
        label: { ar: 'بيتزا نوڤا — مطعم تجريبي ببيانات وهمية (الطلب المسبق والقائمة)', en: 'Pizza Nova — sample restaurant with synthetic data (order-ahead & menu)' },
        url: 'https://pizza-demo.novixa.dev/',
      },
    ],
    accentColor: '#2563EB',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'booking',
    slug: 'booking',
    name: { ar: 'Novixa Booking', en: 'Novixa Booking' },
    tagline: {
      ar: 'نظام أتمتة المواعيد والحجوزات الذكي للخدمات والفعاليات',
      en: 'Intelligent appointment scheduling & venue booking engine',
    },
    title: {
      ar: 'منصة الحجوزات وإدارة الجداول والمواعيد ذاتية التشغيل',
      en: 'Automated Booking & Schedule Management System',
    },
    description: {
      ar: 'نظام حجز مواعيد للعيادات والصالونات والمراكز التي تعمل بالمواعيد: يختار العميل الخدمة ومقدّمها والوقت المتاح، ويتلقى تأكيداً وتذكيراً، ويدير الفريق الجداول من لوحة واحدة.',
      en: 'Appointment booking for clinics, salons and appointment-led centres: the customer picks the service, the provider and an open slot, receives a confirmation and a reminder, and the team runs the schedules from one dashboard.',
    },
    status: 'GUIDED_DEMO',
    category: { ar: 'منصات التشغيل والخدمات', en: 'Service Automation' },
    cta: {
      heading: {
        ar: 'تريد أن ترى نظام الحجوزات على مواعيدك أنت؟',
        en: 'Want to see the booking system on your own schedule?',
      },
      body: {
        ar: 'لا توجد نسخة تجريبية عامة بعد؛ نعرض النظام في جلسة موجّهة على مثال قريب من نشاطك، ونحدد معك قنوات التذكير وطريقة العربون المناسبة.',
        en: 'There is no public demo yet; we walk you through it in a guided session on an example close to your business, and settle the reminder channels and deposit method with you.',
      },
    },
    targetAudience: {
      ar: 'المراكز الطبية والعيادات، مراكز التجميل والاسترخاء، المعاهد، واستوديوهات التصوير',
      en: 'Medical clinics, wellness & beauty centers, academies, and photo studios',
    },
    problemSolved: {
      ar: 'القضاء على تضارب المواعيد والغياب المفاجئ للعملاء والتنسيق اليدوي المرهق.',
      en: 'Ending double-bookings, customer no-shows, and manual scheduling chats.',
    },
    businessValue: {
      ar: 'جدول واضح بلا تضارب، وتذكير قبل الموعد، وخيار عربون يقلّل الحجوزات غير الجادة.',
      en: 'A clear schedule without double-bookings, a reminder before each appointment, and an optional deposit that discourages casual no-shows.',
    },
    features: {
      ar: [
        'مزامنة فورية للتقويم مع تحديد أوقات العمل والراحة للموظفين',
        'خيار عربون لتأكيد الحجز (طريقة الدفع تُحدَّد عند التنفيذ)',
        'رسائل تأكيد وتذكير بالموعد عبر القناة التي تُعتمد عند التنفيذ',
        'لوحة تحكم لإدارة مقدمي الخدمة والأقسام والصالات',
        'سجل كامل لبيانات العملاء وحساب العائد على كل موظف',
      ],
      en: [
        'Live calendar synchronization with custom working slots and breaks',
        'Optional deposit to confirm a booking (payment method agreed at setup)',
        'Confirmation and reminder messages over the channel agreed at setup',
        'Multi-staff & resource availability allocation',
        'Client profile management and revenue tracking per service provider',
      ],
    },
    targetIndustries: {
      ar: ['المراكز الطبية والعيادات', 'الفنادق ومنتجعات الضيافة', 'مراكز التجميل والاسترخاء', 'المعاهد والمراكز التدريبية'],
      en: ['Medical Clinics', 'Hotels & Resorts', 'Beauty & Wellness', 'Training Centers'],
    },
    metrics: [
      { label: { ar: 'تأكيد المواعيد', en: 'Appointment confirmation' }, value: { ar: 'تأكيد وتذكير قبل الموعد', en: 'Confirmation and reminder before each slot' } },
    ],
    demoUrl: '/contact',
    accentColor: '#0EA5E9',
    iconName: 'Calendar',
  },
  {
    id: 'pulse',
    slug: 'pulse',
    name: { ar: 'Novixa Pulse', en: 'Novixa Pulse' },
    tagline: {
      ar: 'نبض — صوت الموظفين، أصبح جزءاً من القرار الإداري',
      en: 'Pulse — Employee feedback transformed into actionable strategy',
    },
    title: {
      ar: 'منصة قياس نبض المؤسسة واستطلاع آراء الموظفين الذكية',
      en: 'Enterprise Employee Sentiment & Operational Intelligence Platform',
    },
    description: {
      ar: 'مفهوم منتج قيد الاكتشاف: قناة يرسل فيها الموظفون ملاحظاتهم ومقترحاتهم، تُصنَّف وتُتابَع حتى الإغلاق، وتصل إلى الإدارة كمؤشرات واضحة. لا يوجد إصدار عامل بعد، والوصف أدناه هو النطاق المقترح لا ميزات مُسلَّمة.',
      en: 'A product concept in discovery: a channel where employees send feedback and suggestions that are categorised, tracked to closure and surfaced to management as clear indicators. There is no working release yet; what follows is the proposed scope, not shipped features.',
    },
    status: 'CONCEPT',
    category: { ar: 'مفهوم منتج — قيد الاكتشاف', en: 'Product concept — in discovery' },
    cta: {
      heading: {
        ar: 'هل تحتاج مؤسستك قناة منظمة لملاحظات الموظفين؟',
        en: 'Does your organisation need a structured channel for staff feedback?',
      },
      body: {
        ar: 'نبض ما زال مفهوماً ولم يُطلق بعد. إن كانت لديك هذه الحاجة فأخبرنا بها: نتحدث مع المؤسسات المهتمة قبل البناء، أو نبني لك حلاً مخصصاً.',
        en: 'Pulse is still a concept and has not been released. If you have this need, tell us: we talk to interested organisations before building, or we build a custom solution for you.',
      },
    },
    targetAudience: {
      ar: 'الشركات والمؤسسات الكبرى، المستشفيات، سلاسل الفروع، والشركات التقنية',
      en: 'Enterprises, hospital chains, retail networks, and technology firms',
    },
    problemSolved: {
      ar: 'غياب الشفافية وصعوبة وصول صوت الموظفين الميدانيين للإدارة العليا وتأخر حل المشاكل.',
      en: 'Delayed feedback loops, executive blindspots, and untracked workplace friction.',
    },
    businessValue: {
      ar: 'اكتشاف التحديات التشغيلية قبل تحولها لأزمات ورفع ولاء وإنتاجية الفرق.',
      en: 'Proactive detection of operational bottlenecks with automated analytics.',
    },
    features: {
      ar: [
        'مشاركة باسم أو دون اسم (نموذج حماية الهوية يُصمَّم ويُراجَع قبل أي إطلاق)',
        'تصنيف الملاحظات آلياً (تشغيلي، بيئة عمل، مقترحات نمو)',
        'لوحة قيادة للإدارة مع مؤشر صحة بيئة العمل (Pulse Score)',
        'نظام التصويت والتعليقات التفاعلية ومتابعة حالة معالجة المشكلات',
      ],
      en: [
        'Named or unnamed feedback (the identity-protection model is designed and reviewed before any release)',
        'Automated classification of topics (Operations, Culture, Growth Ideas)',
        'Executive Pulse Score dashboard and sentiment trends',
        'Internal upvoting and priority resolution tracking',
      ],
    },
    targetIndustries: {
      ar: ['الشركات والمؤسسات', 'المستشفيات والمراكز الطبية', 'سلاسل المطاعم والضيافة', 'الشركات التقنية'],
      en: ['Enterprises', 'Healthcare Chains', 'Hospitality Groups', 'Tech Companies'],
    },
    metrics: [
      { label: { ar: 'المشاركة', en: 'Participation' }, value: { ar: 'مشاركة سرية أو معلنة الهوية', en: 'Anonymous or named participation' } },
      { label: { ar: 'إغلاق الملاحظات', en: 'Note resolution' }, value: { ar: 'تتبّع زمن الإغلاق لكل ملاحظة', en: 'Time-to-close tracked per note' } },
    ],
    demoUrl: '/contact',
    accentColor: '#14B8A6',
    iconName: 'Activity',
  },
  {
    id: 'muhajim',
    slug: 'muhajim',
    name: { ar: 'Novixa Muhajim', en: 'Novixa Muhajim' },
    tagline: {
      ar: 'تغيير مقاس، ضغط، توضيح، وإزالة خلفية الصور مجاناً 100% داخل المتصفح',
      en: '100% in-browser image resizing, compression, clarity & AI background removal',
    },
    title: {
      ar: 'منصة مُحجِّم: ضغط، توضيح، إزالة الخلفية، وتحويل الصيغ داخل المتصفح دون رفع',
      en: 'Muhajim: Client-Side Image Optimization, Clarity Studio, AI Background Removal & Format Converter',
    },
    description: {
      ar: 'أداة سحابية حرة طوّرتها نوڤيكسا لمعالجة وضغط وتوضيح الصور وإزالة الخلفية بالذكاء الاصطناعي وتحويل الصيغ (WebP, SVG, AVIF, PNG, JPG, ICO, PDF, BMP) محلياً داخل المتصفح عبر Web Workers دون رفع أي ملف إلى خوادم خارجية، مع قوالب الهويات والجوازات ومتاجر سلة وزد وتصدير ZIP جماعي.',
      en: 'A free, privacy-first browser studio built by Novixa. It resizes, compresses, sharpens, removes backgrounds with in-browser AI, and converts across WebP, AVIF, PNG, JPG, SVG, ICO, PDF, and BMP locally via Web Workers without uploading files to any server—with batch ZIP export and presets for passport/ID photos and Salla/Zid stores.',
    },
    status: 'FREE',
    category: { ar: 'أدوات معالجة الصور الرقمية', en: 'Browser Image Engine' },
    cta: {
      heading: {
        ar: 'جرّب مُحجِّم الآن — مجاناً ودون تسجيل',
        en: 'Try Muhajim now — free, no sign-up',
      },
      body: {
        ar: 'افتح الأداة وعالج صورك مباشرة. لديك ملاحظة أو صيغة تحتاجها؟ راسلنا.',
        en: 'Open the tool and process your images straight away. Missing a format or have feedback? Write to us.',
      },
    },
    targetAudience: {
      ar: 'المطورون، أصحاب المتاجر الإلكترونية، المصممون، ورواد الأعمال',
      en: 'Developers, e-commerce store owners, designers, and creators',
    },
    problemSolved: {
      ar: 'بطء تحميل الصور وضياع الخصوصية عند الرفع لخوادم طرف ثالث وحواجز الدفع المفروضة على المهام البسيطة.',
      en: 'Slow page loads, privacy risks from server uploads, and paywalls on simple daily asset tasks.',
    },
    businessValue: {
      ar: 'معالجة محلية فورية في المتصفح 100% تضمن خصوصية كاملة للملفات وسرعة فائقة دون استهلاك لسيرفرات الشركة.',
      en: 'Zero-latency, 100% client-side privacy with no uploads, lowering data risks and operational friction.',
    },
    features: {
      ar: [
        'معالجة صور محلية 100% داخل المتصفح عبر Web Workers دون رفع الملفات لأي خادم',
        'تحويل فوري بين 8 صيغ حديثة ومكتبية (WebP, AVIF, PNG, JPG, SVG, ICO, PDF, BMP)',
        'إزالة خلفية الصور بالذكاء الاصطناعي وتوضيح المستندات والصور الباهتة محلياً',
        'قوالب جاهزة لصور الجوازات والهويات (<100KB / <200KB) ومتاجر سلة وزد، مع تصدير جماعي ZIP',
      ],
      en: [
        '100% local Web Worker browser execution with zero server uploads or latency',
        'Instant conversion across 8 formats: WebP, AVIF, PNG, JPG, SVG, ICO, PDF, and BMP',
        'In-browser AI background removal and clarity/document enhancement studio',
        'Batch processing with one-click ZIP export plus passport/ID (<100KB/<200KB) and Salla/Zid presets',
      ],
    },
    targetIndustries: {
      ar: ['المتاجر الإلكترونية والتجارة الرقمية', 'المصورون والمصممون', 'المطورون والشركات التقنية'],
      en: ['E-Commerce Stores', 'Designers & Photographers', 'Developers & Tech Teams'],
    },
    metrics: [
      { label: { ar: 'التكلفة', en: 'Cost' }, value: { ar: 'مجاني 100%', en: '100% Free' } },
      { label: { ar: 'الخصوصية', en: 'Privacy' }, value: { ar: 'معالجة داخل المتصفح بدون رفع', en: 'Client-side only, no uploads' } },
    ],
    deploymentOptions: {
      ar: ['متاح مباشرة عبر الويب دون تثبيت'],
      en: ['Runs on the web, nothing to install'],
    },
    customizationOptions: {
      ar: ['استخدام فوري بدون قيود', 'إمكانية إرسال المقترحات والتحسينات'],
      en: ['Instant usage without restrictions', 'Feature requests & feedback welcome'],
    },
    supportIncluded: {
      ar: ['دعم مجتمعي وتحديثات دورية'],
      en: ['Community updates and ongoing iterations'],
    },
    screenshots: [
      {
        src: '/images/products/screens/muhajim.jpg',
        url: 'https://muhajim.novixa.dev/',
        alt: {
          ar: 'أداة مُحجِّم: منطقة سحب الصور وإفلاتها والصيغ المدعومة',
          en: 'Muhajim: the drag-and-drop area for images and the supported formats',
        },
        capturedAt: '2026-11-21',
      },
    ],
    demoUrl: 'https://muhajim.novixa.dev/',
    demoLabel: { ar: 'افتح مُحجِّم (مجاناً)', en: 'Open Muhajim (free)' },
    demoLinks: [
      {
        label: { ar: 'تشغيل أداة مُحجِّم مباشرة في المتصفح', en: 'Open Muhajim In-Browser Engine' },
        url: 'https://muhajim.novixa.dev/',
      },
    ],
    accentColor: '#3B82F6',
    iconName: 'Sparkles',
  },
];

/**
 * Legacy SolutionCategory for backward compatibility
 */
export const SOLUTIONS: SolutionCategory[] = [
  {
    id: 'platforms',
    slug: 'business-platforms',
    title: { ar: 'منصات الأعمال والأنظمة المخصصة', en: 'Business Platforms' },
    subtitle: { ar: 'أنظمة تشغيلية متكاملة تدمج الفروع والمبيعات والمخزون والعُملاء في شاشة واحدة', en: 'Integrated operational engines unifying branches, inventory, and analytics' },
    description: { ar: 'نبني أنظمة إدارة مركزية مخصصة للشركات متنامية الحجم. نوحّد العمليات المشتتة بين الإكسل والواتساب والأنظمة القديمة في منصة واحدة آمنة وسريعة.', en: 'Custom centralized management engines built for growth. Eliminate fragmented spreadsheets and legacy gaps with unified operational hubs.' },
    features: {
      ar: ['إدارة الفروع المتعددة والمستودعات', 'ربط الدفع الإلكتروني والفوترة الذكية', 'تحليلات تشغيلية مباشرة ولوحات قيادة', 'نظام صلاحيات متقدم وإدارة الموظفين'],
      en: ['Multi-branch & inventory sync', 'Smart billing & payment gateway integration', 'Live operational metrics & dashboards', 'Role-based access & staff workflows'],
    },
    businessImpact: { ar: 'أخطاء تشغيلية أقل وطلبات تُنفَّذ بمسار واضح', en: 'Fewer operational errors and orders that follow a clear path' },
    iconName: 'Building2',
    badge: { ar: 'للشركات متعددة الأقسام', en: 'Multi-department' },
  },
  {
    id: 'saas',
    slug: 'saas',
    title: { ar: 'منتجات SaaS السحابية', en: 'Cloud SaaS Products' },
    subtitle: { ar: 'تطوير منصات سحابية متكاملة متعددة المستأجرين (Multi-Tenant Architecture)', en: 'Multi-tenant cloud architectures designed for recurring revenue scale' },
    description: { ar: 'نساعد الشركات والمبتكرين على تحويل الأفكار البرمجية إلى منتجات SaaS قابلة للتوسع، مع إدارة الاشتراك والتحليلات والعزل الأمني الكامل للبيانات.', en: 'We engineer multi-tenant SaaS products with robust subscription management, secure data isolation, and low-latency global edge deployment.' },
    features: {
      ar: ['بنية سحابية متعددة المشتركين (Multi-Tenant)', 'إدارة الاشتراكات والتجديد التلقائي', 'بوابات دفع واشتراكات دورية', 'واجهات برمجية API للتكامل المباشر'],
      en: ['Multi-tenant isolated data stores', 'Automated recurring billing & tiers', 'API-first design for seamless integrations', 'Global low-latency serverless edge'],
    },
    businessImpact: { ar: 'بناء منتج رقمي بقيمة استثمارية ومقاييس نمو مستدامة', en: 'Scalable asset foundation with predictable recurring revenue' },
    iconName: 'Cloud',
    badge: { ar: 'بنية هندسية مرنة', en: 'Multi-Tenant' },
  },
  {
    id: 'commerce',
    slug: 'digital-commerce',
    title: { ar: 'التجارة الرقمية والمتاجر', en: 'Digital Commerce' },
    subtitle: { ar: 'متاجر ومنصات بيع مخصصة عالية السرعة ومصممة لزيادة المبيعات', en: 'Bespoke, high-converting digital storefronts and B2B ordering systems' },
    description: { ar: 'أكثر من مجرد متجر إلكتروني؛ نبني تجارب شراء فائقة السرعة مع ربط معقد لمخزون الفروع، حلول توصيل، وأنظمة ولاء مخصصة.', en: 'Beyond basic shopping carts—we build lightning-fast commerce engines synced with ERP inventory, logistics providers, and loyalty programs.' },
    features: {
      ar: ['تجربة تسوق فائقة السرعة وشاشات سلسة', 'تكامل مباشر مع شركات الشحن والربط البنكي', 'إدارة سلة المشتريات المعقدة والخصومات', 'نظام إدارة العروض والولاء المتقدم'],
      en: ['Sub-second load speeds & seamless checkout', 'Logistics API & ERP inventory sync', 'Dynamic discounting & promotional engine', 'Custom loyalty & rewards programs'],
    },
    businessImpact: { ar: 'تجربة شراء أوضح وأسرع، ومخزون واحد للمتجر والمعرض', en: 'A clearer, faster checkout and one stock for the store and the shop floor' },
    iconName: 'ShoppingCart',
    badge: { ar: 'نمو المبيعات', en: 'High Conversion' },
  },
  {
    id: 'booking',
    slug: 'booking-systems',
    title: { ar: 'أنظمة الحجوزات والجدولة', en: 'Booking & Scheduling' },
    subtitle: { ar: 'منصات حجز المواعيد والجداول الزمنية وإدارة الصالات والخدمات', en: 'Smart reservation, scheduling, and resource allocation platforms' },
    description: { ar: 'حلول حجز ذكية للصالات الرياضية، مراكز الألعاب، العيادات، والفنادق. تجربة حجز سلسة للعملاء مع لوحة تحكم تشغيلية لمنع التضارب.', en: 'Custom booking hubs for gaming arenas, healthcare clinics, hospitality, and venues with real-time slot lock and automated customer reminders.' },
    features: {
      ar: ['حجز فوري مع منع التعارض الزمني', 'إشعارات واتساب وتنبيهات تأكيد المواعيد', 'إدارة الموارد والصالات والموظفين', 'دفع عربون وإدارة الإلغاء الذكية'],
      en: ['Real-time slot locking with zero conflicts', 'Automated WhatsApp & SMS reminders', 'Resource & staff scheduling dashboard', 'Deposit locks & cancellation logic'],
    },
    businessImpact: { ar: 'جدول بلا تداخل وتذكير قبل كل موعد', en: 'A schedule without overlaps and a reminder before every appointment' },
    iconName: 'CalendarCheck',
    badge: { ar: 'أتمتة التشغيل', en: 'Automated Flow' },
  },
  {
    id: 'custom',
    slug: 'custom-software',
    title: { ar: 'البرمجيات المخصصة والبنية التحتية', en: 'Custom Software & Infrastructure' },
    subtitle: { ar: 'هندسة نظم معقدة تناسب متطلبات أعمالك الفريدة من الصفر', en: 'Tailor-made software architectures for complex, proprietary domain needs' },
    description: { ar: 'عندما لا تكفي الحلول الجاهزة، نبني أنظمة برمجية مخصصة بالكامل من القواعد الأمنية وحتى الواجهات التفاعلية بما يطابق نموذج عملك الفريد.', en: 'When off-the-shelf software falls short, we design custom systems engineered strictly around your proprietary workflows and security standards.' },
    features: {
      ar: ['تصميم بنية تحتية مخصصة وحماية فائقة', 'واجهات برمجة التطبيقات APIs متطورة', 'تراسل فوري ومزامنة للبيانات', 'توثيق تقني كامل واختبارات مؤتمتة'],
      en: ['Custom architecture built for high concurrency', 'REST & GraphQL API design', 'Real-time WebSocket data pipelines', 'Comprehensive specs & automated tests'],
    },
    businessImpact: { ar: 'امتلاك أصل تقني ملك لشركتك بالكامل ودائم التطور', en: 'Full proprietary ownership of your core technology asset' },
    iconName: 'Cpu',
    badge: { ar: 'أصل تقني مخصص', en: 'Bespoke Asset' },
  },
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'restaurants',
    slug: 'restaurants',
    name: { ar: 'المطاعم والمقاهي', en: 'Restaurants & Cafes' },
    description: { ar: 'حلول تشغيلية ترفع سرعة الخدمة، توحد طلبات التوصيل والدفع، وتمنع هدر المواد المطبخية.', en: 'Operational software designed to accelerate table turnover, streamline KDS routing, and optimize inventory.' },
    challenges: {
      ar: ['بطء وصول الطلبات للمطبخ في أوقات الذروة', 'ضياع تتبع مخزون المواد المباشرة بين الفروع', 'اعتماد كلي على شاشات مجزأة ورسائل الواتساب'],
      en: ['Kitchen bottlenecks during peak rush hours', 'Inaccurate ingredient inventory across multi-branches', 'Reliance on disconnected POS and manual messaging'],
    },
    solutions: {
      ar: ['نظام KDS موحد للمطبخ والصالة', 'منصة طلبات الكيو آر التفاعلية', 'ربط تلقائي بين المبيعات والمخزون المتبقي'],
      en: ['Unified Kitchen Display System (KDS)', 'Self-service QR ordering & instant payment', 'Automated ingredient depletion tracking'],
    },
    productModules: {
      ar: ['Novixa Restaurant', 'شاشة المطبخ (KDS)', 'الطلب المسبق والاستلام'],
      en: ['Novixa Restaurant', 'Kitchen display (KDS)', 'Order-ahead & pickup'],
    },
    iconName: 'Utensils',
    measuredBy: [
      { label: { ar: 'زمن التحضير', en: 'Preparation time' }, value: { ar: 'من وصول الطلب إلى جاهزيته', en: 'From order received to order ready' } },
      { label: { ar: 'دقة الطلب', en: 'Order accuracy' }, value: { ar: 'نسبة الطلبات المُسلَّمة دون تعديل', en: 'Share of orders delivered without correction' } },
    ],
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    name: { ar: 'الرعاية الصحية والعيادات', en: 'Healthcare & Clinics' },
    description: { ar: 'أنظمة إدارة المواعيد، ملفات المرضى الإلكترونية، والتنبيهات المباشرة مع الحفاظ على سرية البيانات.', en: 'Patient record systems, appointment booking, and automated WhatsApp reminders.' },
    challenges: {
      ar: ['نسبة عالية لتخلف المرضى عن المواعيد المحجوزة', 'صعوبة مشاركة السجل الطبي بين الأطباء والفروع', 'المتابعة اليدوية المعقدة للفحوصات والنتائج'],
      en: ['High patient no-show rates without deposit verification', 'Fragmented medical history files across branches', 'Time-consuming manual WhatsApp appointment updates'],
    },
    solutions: {
      ar: ['تأكيد المواعيد بالدفع الجزئي والتنبيه التلقائي', 'سجل طبي رقمي موحد وآمن للغاية', 'بوابة العميل لمراجعة النتائج والوصفات'],
      en: ['Automated deposit verify & SMS/WhatsApp sync', 'Unified encrypted electronic patient record (EHR)', 'Patient portal for lab results and prescription access'],
    },
    productModules: {
      ar: ['Novixa Booking (عرض موجّه)', 'ملف المريض (تطوير مخصص)', 'تذكير المواعيد'],
      en: ['Novixa Booking (guided demo)', 'Patient file (custom build)', 'Appointment reminders'],
    },
    iconName: 'HeartPulse',
    measuredBy: [
      { label: { ar: 'الحضور', en: 'Attendance' }, value: { ar: 'نسبة المواعيد التي حضرها المريض', en: 'Share of appointments the patient attended' } },
      { label: { ar: 'الوصول للملف', en: 'File access' }, value: { ar: 'زمن العثور على ملف المريض', en: 'Time to find a patient file' } },
    ],
  },
  {
    id: 'commerce',
    slug: 'commerce',
    name: { ar: 'التجارة والمتاجر', en: 'Commerce & Retail' },
    description: { ar: 'منصات بيع رقمية مخصصة تجمع بين المتجر الإلكتروني، نقاط البيع في المعارض، وإدارة المستودعات.', en: 'Omnichannel retail engines unifying physical store POS with high-volume online storefronts.' },
    challenges: {
      ar: ['تعارض كميات المتجر الإلكتروني مع المبيعات المباشرة', 'بطء تحميل صفحات المنتجات وتخارج المشترين', 'عدم وجود برنامج ولاء يربط العميل بمعارض الفروع'],
      en: ['Stockouts caused by delayed store vs online inventory sync', 'Slow page rendering leading to high shopping cart bounce', 'Lack of unified loyalty points between retail and web'],
    },
    solutions: {
      ar: ['مزامنة المبيعات بين المتجر والمعرض بالثواني', 'واجهات فائقة السرعة مع تجربة اختيار ممتازة', 'نظام ولاء مدمج برقم هاتف العميل'],
      en: ['Real-time multi-location inventory reconciliation', 'Ultra-fast headless commerce checkout', 'Single customer ID & universal loyalty balance'],
    },
    productModules: {
      ar: ['متجر إلكتروني مخصص', 'ربط نقطة البيع بالمخزون', 'برنامج ولاء برقم الهاتف'],
      en: ['Custom online store', 'POS-to-stock integration', 'Phone-number loyalty programme'],
    },
    iconName: 'Store',
    measuredBy: [
      { label: { ar: 'سرعة الصفحات', en: 'Page speed' }, value: { ar: 'مؤشرات Core Web Vitals على أجهزة الزوار', en: 'Core Web Vitals on visitors’ devices' } },
      { label: { ar: 'تطابق المخزون', en: 'Stock match' }, value: { ar: 'الفرق بين مخزون المتجر والمعرض', en: 'Gap between online and in-store stock' } },
    ],
  },
  {
    id: 'property-ind',
    slug: 'property',
    name: { ar: 'العقارات والمشاريع', en: 'Real Estate & Properties' },
    description: { ar: 'منصات إدارة المحافظ العقارية، تتبع الإيجارات، وبوابات الوسطاء التفاعلية.', en: 'Real estate portfolio management, lease tracking, and broker interactive portals.' },
    challenges: {
      ar: ['تأخر تحصيل الإيجارات ونسيان مواعيد التجديد', 'تشتت عروض الوحدات بين المكاتب والوسطاء', 'صعوبة استخراج تقارير الإشغال'],
      en: ['Overdue lease payments and untracked renewals', 'Scattered unit listings across independent brokers', 'Manual occupancy calculations'],
    },
    solutions: {
      ar: ['لوحة تحكم مركزية للوحدات والعقود', 'تنبيهات تلقائية للمستأجرين عبر الواتساب', 'بوابة وسطاء بعمولات محوسبة'],
      en: ['Central property dashboard with live occupancy maps', 'Automated rent reminders via WhatsApp', 'Dedicated broker portal with commission logic'],
    },
    productModules: {
      ar: ['Novixa Aqar', 'لوحة الوكلاء', 'العقود وطلبات الصيانة'],
      en: ['Novixa Aqar', 'Agent dashboard', 'Leases & maintenance requests'],
    },
    iconName: 'Building2',
    measuredBy: [
      { label: { ar: 'التحصيل في موعده', en: 'On-time collection' }, value: { ar: 'نسبة الإيجارات المحصَّلة قبل الاستحقاق', en: 'Share of rent collected by its due date' } },
      { label: { ar: 'متابعة الطلبات', en: 'Request follow-up' }, value: { ar: 'زمن الرد على طلب المعاينة', en: 'Time to answer a viewing request' } },
    ],
  },
];

/**
 * Verified Public Platforms & Ecosystem Sites Engineered by Novixa
 * Each entry corresponds directly to a live *.novixa.dev subdomain and a
 * public Novixa-dev repository stating Novixa's engineering role.
 */
export const DEPLOYED_PLATFORMS: DeployedPlatform[] = [
  {
    id: 'hadramout-center',
    name: {
      ar: 'منصة مركز حضرموت للدراسات التاريخية والتوثيق والنشر',
      en: 'Hadramout Center for Historical Studies & Publishing',
    },
    category: { ar: 'أرشيف معرفي مفتوح', en: 'Open Digital Archive' },
    kind: { ar: 'مبادرة غير ربحية من نوڤيكسا', en: 'Pro-bono Institutional Build' },
    summary: {
      ar: 'منصة أرشيف رقمي ومعرفة مفتوحة عربي أولاً تضم 1,454 مادة بحثية وكتاباً وخبراً وفعالية، مبنية بـ Next.js و Payload CMS 3.',
      en: 'Arabic-first open digital knowledge & archival platform housing 1,454 historical articles, books, issues, and events on Next.js & Payload CMS 3.',
    },
    stack: ['Next.js', 'Payload CMS 3', 'TypeScript', 'libSQL'],
    url: 'https://hadramout-center.novixa.dev/ar',
    urlEn: 'https://hadramout-center.novixa.dev/en',
    repoUrl: 'https://github.com/Novixa-dev/hadramout-center-platform',
  },
  {
    id: 'hrc-center',
    name: {
      ar: 'منصة مركز بحوث حضرموت — جامعة الأحقاف',
      en: 'Hadramout Research Center — Al-Ahgaff University',
    },
    category: { ar: 'مؤسسة بحثية وأكاديمية', en: 'Academic & Research Portal' },
    kind: { ar: 'مبادرة غير ربحية من نوڤيكسا', en: 'Pro-bono Institutional Build' },
    summary: {
      ar: 'منصة ثنائية اللغة لمركز بحوث حضرموت تعرض المجلة العلمية المحكمة وبرامج التدريب والمؤتمرات ومسارات التواصل البحثي.',
      en: 'Bilingual digital platform for Hadramout Research Center featuring its peer-reviewed journal, training diplomas, and academic inquiries.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WCAG AA/AAA'],
    url: 'https://hrc.novixa.dev/ar',
    urlEn: 'https://hrc.novixa.dev/en',
    repoUrl: 'https://github.com/Novixa-dev/hrc-center-website',
  },
  {
    id: 'easy-visa',
    name: {
      ar: 'منصة Easy Visa لخدمات السفر والتأشيرات — المكلا',
      en: 'Easy Visa — Travel & Visa Operations Platform',
    },
    category: { ar: 'السفر والتأشيرات', en: 'Travel & Visa Services' },
    kind: { ar: 'منصة أعمال متكاملة', en: 'Client Operations Platform' },
    summary: {
      ar: 'منصة ثنائية اللغة لتقديم طلبات التأشيرات وحجز مقاعد الرحلات وتتبع الطلب برقم مرجعي مع لوحة إدارة كاملة للمحتوى والمدفوعات.',
      en: 'Bilingual travel and visa portal supporting service requests, scheduled trip seat booking, payment tracking, and reference-number lookup.',
    },
    stack: ['Next.js', 'Payload CMS 3', 'PostgreSQL', 'Tailwind CSS'],
    url: 'https://easy-visa.novixa.dev/ar',
    urlEn: 'https://easy-visa.novixa.dev/en',
    repoUrl: 'https://github.com/Novixa-dev/easy-visa',
  },
  {
    id: 'chronoscope',
    name: {
      ar: 'كرونوسكوب — دليل الساعات الذكية المستقل',
      en: 'Chronoscope — Independent Smartwatch Buying Guide',
    },
    category: { ar: 'منصة مراجعات تقنية', en: 'Independent Buying Guide' },
    kind: { ar: 'منتج محتوى ومقارنات من نوڤيكسا', en: 'Novixa Editorial & Finder Product' },
    summary: {
      ar: 'دليل عربي أولاً لاختيار الساعات الذكية يضم استوديو مقارنات ومعالج ترشيح موثق المواصفات، مصمم بمعايير وصولية صارمة.',
      en: 'Arabic-first independent smartwatch buying guide with a spec compare studio and guided finder built with strict accessibility gates.',
    },
    stack: ['Next.js', 'React 19', 'TypeScript', 'next-intl'],
    url: 'https://chronoscope.novixa.dev/ar',
    urlEn: 'https://chronoscope.novixa.dev/en',
  },
  {
    id: 'huruf-platform',
    name: {
      ar: 'حروف (Huruf) — منصة المكتبة الرقمية اليمنية',
      en: 'Huruf — The Yemeni Digital Library Platform',
    },
    category: { ar: 'مكتبة رقمية وبحث دلالي', en: 'Digital Library & Semantic Search' },
    kind: { ar: 'منظومة معرفية مفتوحة المصدر', en: 'Full-Stack Knowledge Ecosystem' },
    summary: {
      ar: 'منظومة مكتبة رقمية متكاملة تدعم البحث العربي المتقدم والبحث الدلالي، وأدوات البحث بالذكاء الاصطناعي، واستيعاب الكتب متعددة الصيغ.',
      en: 'Full-stack digital library ecosystem featuring advanced Arabic and semantic search, AI research tools, and multi-format book ingestion.',
    },
    stack: ['Next.js', 'TypeScript', 'Semantic Search', 'AI Research'],
    url: 'https://github.com/Novixa-dev/huruf-platform',
    urlEn: 'https://github.com/Novixa-dev/huruf-platform',
    repoUrl: 'https://github.com/Novixa-dev/huruf-platform',
  },
  {
    id: 'novixa-work-os',
    name: {
      ar: 'Novixa WorkOS — نظام التشغيل الداخلي لإدارة المشاريع والعملاء',
      en: 'Novixa WorkOS — Unified Operations & Delivery OS',
    },
    category: { ar: 'نظام تشغيل مؤسسي', en: 'Internal Operating System' },
    kind: { ar: 'منظومة تشغيل من نوڤيكسا', en: 'Novixa Proprietary OS' },
    summary: {
      ar: 'منظومة تشغيل موحدة تربط تنفيذ العمل اليومي، تسليم المشاريع، خرائط طريق المنتجات، وعلاقات العملاء في بوابة آمنة.',
      en: 'Unified operating system connecting daily work execution, project delivery, product roadmaps, and client relationships.',
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'RBAC'],
    url: 'https://novixa-work-os.novixa.dev',
    urlEn: 'https://novixa-work-os.novixa.dev',
    repoUrl: 'https://github.com/Novixa-dev/novixa-work-os',
  },
  {
    id: 'bffos',
    name: {
      ar: 'مؤسسة الصندوق الخيري للطلاب المتفوقين',
      en: 'Charitable Fund for Outstanding Students (BFFOS)',
    },
    category: { ar: 'مؤسسة تعليمية وخيرية', en: 'Educational & Charitable Portal' },
    kind: { ar: 'منصة مؤسسية وبوابة تبرعات', en: 'Institutional & Donation Platform' },
    summary: {
      ar: 'منصة ثنائية اللغة للمؤسسة تعرض المنح الدراسية، السكن الطلابي، المركز الإعلامي، وبوابة تبرعات سريعة تدعم مدى والبطاقات.',
      en: 'Bilingual institutional portal showcasing scholarships, student housing, media center, and a quick donation gateway.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Bilingual'],
    url: 'https://bffos.novixa.dev/ar',
    urlEn: 'https://bffos.novixa.dev/en',
    repoUrl: 'https://github.com/Novixa-dev/bffos',
  },
  {
    id: 'azzan-wajeha',
    name: {
      ar: 'واجهة (Wajeha) — دليل ومحلات المدينة السكنية',
      en: 'Wajeha — Local City Storefront Showcase',
    },
    category: { ar: 'تجارة محلية', en: 'Local Commerce Directory' },
    kind: { ar: 'منصة أسواق محلية', en: 'City Storefront Platform' },
    summary: {
      ar: 'منصة "شوف قبل ما تروح" لاستعراض محلات المدينة، مقارنة الأسعار والعروض بالريال اليمني، والتحقق من حالة الفتح والتواصل عبر واتساب.',
      en: 'Local city storefront platform to browse neighborhood shops, compare prices and offers, check open status, and message via WhatsApp.',
    },
    stack: ['Next.js', 'TypeScript', 'Mobile-First', 'RTL'],
    url: 'https://azzan.novixa.dev',
    urlEn: 'https://azzan.novixa.dev',
  },
  {
    id: 'hakeem-games',
    name: {
      ar: 'ألعاب حكيم — بوابة ألعاب عربية مجانية',
      en: 'Hakeem Games — Free Arabic Mobile & Web Games',
    },
    category: { ar: 'ألعاب وتطبيقات عربية', en: 'Arabic Games & Utilities' },
    kind: { ar: 'منتج ترفيهي من نوڤيكسا', en: 'Novixa Consumer Portal' },
    summary: {
      ar: 'بوابة ألعاب عربية مجانية تحفظ الخصوصية لأجهزة أندرويد والمتصفح بدون جمع بيانات، مع دليل تثبيت وتحقق SHA-256.',
      en: 'Privacy-preserving free Arabic mobile and browser games portal with Android APK verification and instant web play.',
    },
    stack: ['Web', 'Android APK', 'Arabic-First', 'Zero-Tracking'],
    url: 'https://hakeem-games.novixa.dev',
    urlEn: 'https://hakeem-games.novixa.dev',
  },
];

/**
 * Case Studies honestly labeled as Demonstrations, Concepts, and Prototypes
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'black-spider',
    slug: 'black-spider',
    client: 'Black Spider Gaming Arena',
    title: {
      ar: 'تحويل مركز ألعاب وترفيه إلى منصة رقمية متكاملة للحجز وتجربة اللاعبين',
      en: 'Product concept for booking and lounge operations at a gaming arena',
    },
    industry: { ar: 'الألعاب والترفيه الإلكتروني', en: 'Gaming & Esports' },
    location: { ar: 'الشرق الأوسط', en: 'Middle East' },
    caseStudyType: 'Product Demonstration',
    caseStudyTypeLabel: { ar: 'عرض توضيحي لمنتج (Product Demo)', en: 'Product Demonstration' },
    challenge: {
      ar: 'سيناريو العرض: صالة ألعاب تزدحم في عطلة نهاية الأسبوع، وتُدار حجوزات غرف VIP يدوياً، وتتأخر طلبات الوجبات أثناء اللعب.',
      en: 'Demo scenario: a gaming lounge that gets crowded at weekends, books VIP rooms by hand, and serves food late during play.',
    },
    strategy: {
      ar: 'تصميم منصة نظام تشغيل ألعاب مخصص يدمج شاشات الحجز المسبق عبر الجوال، مع نظام توقيت أجهزة تلقائي ورابط طلبات سريعة من شاشة اللاعب.',
      en: 'Engineered an integrated gaming lounge platform combining web pre-booking, automated PC station time locks, and in-seat QR refreshment ordering.',
    },
    solution: {
      ar: 'يعرض النموذج حجز المقاعد أونلاين، ولوحة تشغيل للصالة، وجدول بطولات — كعرض لإمكانات المنتج لا كمشروع مُسلَّم لعميل.',
      en: 'The demonstration shows online seat booking, a lounge operator dashboard and a tournament bracket — a showcase of product capability, not a project delivered to a client.',
    },
    features: {
      ar: [
        'حجز أجهزة الكمبيوتر وغرف VIP واختيار المواصفات مسبقاً',
        'شاشة طلب المأكولات الذكية المربوطة بمطبخ الصالة',
        'عداد وقت تنازلي تلقائي يقفل الجهاز فور انتهاء الباقة',
        'إحصائيات إشغال الصالة والإيرادات اليومية',
      ],
      en: [
        'Online station & VIP lounge seat reservation system',
        'In-seat QR F&B ordering routed to lounge kitchen POS',
        'Automated hardware session countdown & lock mechanism',
        'Live occupancy and revenue heatmaps for management',
      ],
    },
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'WebSockets', 'Redis'],
    metrics: [
      { label: { ar: 'ارتفاع نسبة إشغال الصالة', en: 'Arena Occupancy Rate' }, value: '+42%' },
      { label: { ar: 'نمو مبيعات الوجبات أثناء اللعب', en: 'In-Seat Snack Revenue' }, value: '+65%' },
      { label: { ar: 'تقليل وقت الانتظار', en: 'Customer Wait Time' }, value: '-70%' },
    ],
    heroImageTag: 'BLACK_SPIDER_SCREENSHOT',
  },
  {
    id: 'aura-medical',
    slug: 'aura-medical',
    client: 'Aura Medical Clinics',
    title: {
      ar: 'هندسة منصة حجز مواعيد وإدارة ملفات المرضى لسلسلة عيادات متخصصة',
      en: 'Concept architecture for multi-branch appointment booking and patient records',
    },
    industry: { ar: 'الرعاية الصحية', en: 'Healthcare' },
    location: { ar: 'الخليج العربي', en: 'GCC Region' },
    caseStudyType: 'Concept',
    caseStudyTypeLabel: { ar: 'معمارية مفاهيمية (Concept Architecture)', en: 'Concept Architecture' },
    challenge: {
      ar: 'سيناريو مفاهيمي: سلسلة عيادات افتراضية بثلاثة فروع، يتغيب مرضاها عن المواعيد لغياب التذكير، وتتوزع ملفاتهم بين الفروع.',
      en: 'Concept scenario: a hypothetical three-branch clinic group whose patients miss appointments for lack of reminders, with records split across branches.',
    },
    strategy: {
      ar: 'بناء منصة حجز ذكية تلزم العميل بتأكيد الجدية عبر دفع عربون رمزي مع إرسال تذكير تلقائي وتوفير ملف طبي مشفر.',
      en: 'An appointment platform with deposit confirmation, reminders before each visit, and controlled access to a shared patient file.',
    },
    solution: {
      ar: 'نظام حجز فائق السرعة يتيح اختيار الطبيب والفرع والوقت المناسب، مع ربط كامل بالواتساب ولوحة الطبيب المباشرة.',
      en: 'A scenario booking flow for branch, doctor and time selection, with calendar and WhatsApp integration represented as architectural capabilities.',
    },
    features: {
      ar: [
        'تأكيد الحجز بدفع العربون المباشر',
        'تنبيهات واتساب الذكية قبل الموعد بـ 24 ساعة',
        'سجل طبي موحد مشفر يمكن الوصول له عبر جميع الفروع',
      ],
      en: [
        'Instant deposit payment lock at booking',
        '24h automated WhatsApp appointment confirmation',
        'Encrypted multi-branch electronic medical record access',
      ],
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WhatsApp Business API'],
    metrics: [
      { label: { ar: 'انخفاض الغياب عن المواعيد', en: 'No-Show Rate Drop' }, value: '85%' },
      { label: { ar: 'رضا المرضى (هدف السيناريو)', en: 'Patient satisfaction (scenario target)' }, value: '98%' },
    ],
    heroImageTag: 'AURA_MEDICAL_SCREENSHOT',
  },
  {
    id: 'nexus-logistics',
    slug: 'nexus-logistics',
    client: 'Nexus Global Logistics',
    title: {
      ar: 'منصة تتبع الشحنات وإدارة الأسطول والتوزيع الميداني المباشر',
      en: 'Concept prototype for fleet tracking, dispatching and field logistics',
    },
    industry: { ar: 'الخدمات اللوجستية والإمداد', en: 'Logistics & Supply Chain' },
    location: { ar: 'الشرق الأوسط', en: 'Middle East' },
    caseStudyType: 'Prototype',
    caseStudyTypeLabel: { ar: 'نموذج هندسي أولي (Engineering Prototype)', en: 'Engineering Prototype' },
    challenge: {
      ar: 'سيناريو النموذج الأولي: شركة توصيل لا ترى مواقع سائقيها لحظياً، فيكثر سؤال العملاء عن طلباتهم.',
      en: 'Prototype scenario: a delivery operation with no live view of its drivers, so customers keep asking where their orders are.',
    },
    strategy: {
      ar: 'بناء غرفة قيادة رقمية لتتبع الأسطول مع تطبيق جوال مبسط للسائقين للتحديث بدون تعقيد.',
      en: 'Architected an automated dispatcher dashboard paired with a lightweight progressive web app for field drivers.',
    },
    solution: {
      ar: 'منصة لوجستية تعتمد على خرائط تفاعلية دقيقة، توزيع ذكي للمهام، وإشعارات وصول لحظية للعميل النهائي.',
      en: 'A logistics prototype with interactive maps, task distribution and tracking flows that demonstrate the architecture before an operational deployment.',
    },
    features: {
      ar: [
        'خريطة تتبع مباشرة للسيارات والمنتجات',
        'توزيع المهام اللوجستية آلياً وخوارزميات المسارات',
        'رابط تتبع مباشر للعميل برقم الشحنة',
      ],
      en: [
        'Live fleet GPS tracking map interface',
        'Smart route distribution and load balancing',
        'Customer SMS live map tracking link',
      ],
    },
    technologies: ['Next.js', 'TypeScript', 'WebSockets', 'Google Maps API', 'Express'],
    metrics: [
      { label: { ar: 'تحسين كفاءة المسارات', en: 'Route Efficiency' }, value: '+30%' },
      { label: { ar: 'تخفيض استفسارات الدعم', en: 'Support Ticket Reduction' }, value: '-50%' },
    ],
    heroImageTag: 'NEXUS_LOGISTICS_SCREENSHOT',
  },
];

/**
 * 6-Stage Transparent Engagement Lifecycle
 */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: { ar: 'نفهم المشكلة ونحدد النطاق', en: 'Understand & Scope' },
    subtitle: { ar: 'تحليل نموذج العمل والعمليات الحالية', en: 'Deep dive into operational friction' },
    description: {
      ar: 'لا نبدأ بكتابة الكود مباشرة. نجلس مع فريقك لفهم دورة العمل الحقيقية، التحديات اليومية، والنقاط التي تسبب هدر الوقت أو الأرباح، سواء كنت تريد بناء نظام مخصص أو تهيئة حل جاهز.',
      en: 'We never write code before understanding your business reality. We audit your workflows, team friction, and where revenue leaks occur—determining whether you need custom engineering or a configured ready solution.',
    },
    deliverable: { ar: 'وثيقة نطاق المشروع وتحليل المتطلبات (PRD)', en: 'Project Requirements Document & Operational Roadmap' },
    customerBenefit: { ar: 'وضوح تام للهدف والمشكلة قبل إنفاق أي ريال', en: 'Complete alignment on real business priorities before investing' },
  },
  {
    number: '02',
    title: { ar: 'نخطط المعمارية وقواعد البيانات', en: 'Plan Architecture' },
    subtitle: { ar: 'رسم هندسة النظام وتدفق البيانات', en: 'Blueprint data structures & backend stack' },
    description: {
      ar: 'نصمم المعمارية الهندسية للنظام لضمان الأمان، السرعة، وإمكانية التوسع دون الحاجة لإعادة البناء عند نمو شركتك أو زيادة عدد الفروع والمستخدمين.',
      en: 'We map data schemas, security bounds, and cloud endpoints to ensure sub-second response times and effortless future scaling.',
    },
    deliverable: { ar: 'مخطط هندسة النظام وقواعد البيانات (System Blueprint)', en: 'System Blueprint & Database Schema Map' },
    customerBenefit: { ar: 'استثمار آمن في بنية تحتية برمجية تدوم لسنين', en: 'Future-proof technology foundation built to last years' },
  },
  {
    number: '03',
    title: { ar: 'نصمم التجربة والواجهات (UX/UI)', en: 'Design UX/UI' },
    subtitle: { ar: 'واجهات بسيطة ورائعة للمستخدم والتشغيل', en: 'Craft intuitive interfaces & design systems' },
    description: {
      ar: 'نصمم واجهات فائقة الدقة والوضوح (RTL-First). نهتم بأن تكون الواجهة سهلة الاستخدام لموظفيك وسريعة التصفح لعملائك لتقليل وقت إنجاز المعاملات.',
      en: 'We design modern, high-contrast, RTL-first interfaces. Every button, table, and screen is optimized for clarity and rapid operational execution.',
    },
    deliverable: { ar: 'نماذج تفاعلية كاملة (Interactive Prototype)', en: 'Clickable Interactive High-Fidelity Prototype' },
    customerBenefit: { ar: 'معاينة شكل المنتج النهائي بدقة قبل خطوة البرمجة', en: 'Preview and experience the full product before engineering starts' },
  },
  {
    number: '04',
    title: { ar: 'نبني النظام ونختبر الجودة', en: 'Engineer & Quality Test' },
    subtitle: { ar: 'برمجة نظيفة واختبارات أمان صارمة', en: 'Clean, type-safe full-stack implementation & QA' },
    description: {
      ar: 'نكتب برمجيات نظيفة ومعتمدة على أفضل الممارسات عالمياً باستخدام TypeScript مع اختبارات ضغط الأداء، وفحص الأمان لضمان استقراره تحت الضغط العالي.',
      en: 'We build with modern TypeScript and modular architectures. Strict type safety, clean code patterns, automated test suites, and stress testing.',
    },
    deliverable: { ar: 'نسخة تجريبية حية (Staging Build)', en: 'Staging Environment & Weekly Demo Cycles' },
    customerBenefit: { ar: 'تتبع تقدم العمل أسبوعياً ورؤية النظام يتكون أمامك', en: 'Full visibility with active weekly demos and live staging links' },
  },
  {
    number: '05',
    title: { ar: 'ننشر ونهيئ الاستضافة السحابية', en: 'Deploy & Setup Infrastructure' },
    subtitle: { ar: 'نشر آمن على السحابة وتدريب الفريق', en: 'Seamless cloud production release & onboarding' },
    description: {
      ar: 'نرفع النظام على خوادم سحابية مهيأة ومراقبة، ونشرف على ربط النطاقات وبوابات الدفع، مع تقديم جلسات تدريبية لفريقك لبدء العمل بسلاسة.',
      en: 'Zero-downtime deployment to cloud servers, production domain linking, payment gateway activation, and staff onboarding sessions.',
    },
    deliverable: { ar: 'المنتج الحي المباشر (Production Release)', en: 'Production System Live & Fully Configured' },
    customerBenefit: { ar: 'بدء استقبال العمليات والمبيعات دون مشاكل تقنية', en: 'Immediate operational go-live with complete confidence' },
  },
  {
    number: '06',
    title: { ar: 'نساند ونطور باستمرار (SLA)', en: 'Maintain & Continuous SLA' },
    subtitle: { ar: 'شراكة دائمة ومتابعة مؤشرات النمو', en: 'Long-term partnership & continuous upgrades' },
    description: {
      ar: 'علاقتنا لا تنتهي عند الإطلاق. نواصل مراقبة الأداء، وعمل النسخ الاحتياطي، وإصلاح الأخطاء، وإضافة التحسينات مع توسع أعمالك.',
      en: 'Launch is just the start. We continuously monitor server response, maintain daily backups, apply security patches, and ship feature enhancements.',
    },
    deliverable: { ar: 'عقد الصيانة والدعم المستمر (SLA Support)', en: 'SLA Support Agreement & Feature Expansion Roadmap' },
    customerBenefit: { ar: 'فريق تقني متكامل يقف خلف نجاح واستقرار شركتك', en: 'A dedicated, elite engineering team backing your business long term' },
  },
];

// Articles live in their own file; re-exported so existing imports keep working.
export { INSIGHTS } from './insights';

export const FOUNDER_INFO = {
  name: { ar: 'فريق تأسيس نوڤيكسا', en: 'Novixa Engineering Founders' },
  role: { ar: 'مهندسو ومنتجو النظم الرقمية', en: 'Product Engineers & System Architects' },
  quote: {
    ar: 'الأعمال لا تحتاج المزيد من البرامج العشوائية؛ بل تحتاج تقنية متماسكة تفهم كواليس التشغيل، وتعمل بهدوء ودقة لتمكين نمو حقيقي.',
    en: 'Businesses do not need more noise or random software tools; they need cohesive technology that truly understands operational reality and works quietly to empower real growth.',
  },
  story: {
    ar: 'تأسست نوڤيكسا بناءً على ملاحظة جليّة: العديد من الشركات الواعدة في اليمن والخليج تمتلك نموذج عمل ممتاز، ولكنها تعاني من بطء التوسع وتكرار الأخطاء بسبب اعتمادها على أدوات مجزأة ورسائل الواتساب. أتت نوڤيكسا لسد هذه الفجوة عبر تقديم هندسة برمجية رفيعة المستوى تجمع بين البرمجيات المخصصة والحلول الجاهزة سريعة الإطلاق والنشر السحابي المدار.',
    en: 'Novixa was founded on a clear realization: many ambitious companies across Yemen and the GCC have great business models but stall due to fragmented spreadsheets and manual WhatsApp messaging. Novixa bridges this gap by engineering robust software—delivering both bespoke systems, ready-to-deploy productized solutions, and managed cloud operations.',
  },
};
