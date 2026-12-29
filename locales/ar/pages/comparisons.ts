import { sentence, type Competitor, type CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Arabic (/ar/compare/<slug>), keyed by slug. Same
 * shape and same facts as data/comparisons.ts: every category and feature row
 * in the same order. Product and company names stay as they are.
 */

/** Rows several comparisons share, in Arabic. */
const ROWS = {
  license: 'الرخصة',
  selfHost: 'إمكانية الاستضافة الذاتية',
  cloud: 'سحابة مُدارة',
  tokens: 'تتبع استخدام التوكنات',
  cost: 'تكلفة كل طلب',
  runCost: 'تكلفة كل تشغيل للوكيل',
  roi: 'عائد كل وكيل (التكلفة مقابل قيمة النتائج)',
  savings: 'فرص التوفير مرتبة حسب المبلغ',
  pricing: 'تسعير مخصص للنماذج',
  latency: 'مقاييس زمن الاستجابة / p95',
  logging: 'تسجيل المطالبات والردود',
  sdk60: 'قياس تلقائي عبر SDK لأكثر من 60 من نماذج LLM وأطر العمل وقواعد البيانات المتجهة',
  broad: 'قياس تلقائي لطيف واسع من نماذج LLM وأطر العمل',
  stores: 'يعمل مع مخازنك الحالية (ClickHouse وTempo وPrometheus وLoki)',
  gateway: 'بوابة بميزانيات وتخزين مؤقت ومسارات بديلة',
  prompts: 'إدارة المطالبات (بإصدارات)',
  evals: 'التقييمات',
  judges: 'التقييمات (LLM محكِّمًا)',
  agentView: 'عرض مخطط الوكيل والمحادثة',
  experiments: 'التجارب ومجموعات البيانات',
  orgs: 'إدارة المؤسسة',
  grafana: 'استيراد لوحات Grafana',
  freeSelf: 'خطة مجانية باستضافة ذاتية',
}

const GROUPS = {
  roi: 'التكلفة والعائد',
  deploy: 'النشر',
  tracing: 'التتبع',
  gateway: 'البوابة',
  quality: 'الجودة',
  teams: 'الفرق',
  pricing: 'الأسعار',
}

const PER_TRACE = 'لكل تتبع'
const CLOUD_ENT = 'في Cloud والمؤسسات'
const WAITLIST = 'قائمة انتظار'
const PRESETS = '42 إعدادًا جاهزًا'
const PROPRIETARY = 'مملوكة'
const DETAILS = 'إليك المقارنة بالتفصيل.'
const READ_STORES =
  'أردت قراءة بيانات القياس المخزّنة بالفعل في ClickHouse أو Tempo أو Prometheus أو Loki'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'مقارنة OpenLIT وLangfuse',
    description:
      'مقارنة OpenLIT وLangfuse: كلاهما يُستضاف ذاتيًا مجانًا. يضيف OpenLIT تكلفة كل وكيل وعائده وبوابة وحواجز حماية وتجارب. قارن الميزات ومتى تختار كلًا منهما.',
    heroHeadline: 'مقارنة OpenLIT وLangfuse: بديل Langfuse الذي يُظهر عائد كل وكيل',
    heroSubheadline: `كلاهما يتتبع تطبيقات LLM ويجري التقييمات ويُستضاف ذاتيًا مجانًا. يركّز Langfuse على التتبع والمطالبات والتعليق البشري. أما OpenLIT فيسعّر كل تشغيل للوكيل، ويربطه بالنتيجة التي حققها، ويُظهر عائد كل وكيل، مع بوابة وتقييمات وتجارب ومجموعات بيانات مدمجة. ${DETAILS}`,
    features: [
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.deploy,
        features: [
          {
            name: ROWS.license,
            openlit: 'Apache 2.0',
            competitor: 'MIT (النواة) + EE (المؤسسات)',
          },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: 'دعم البث المتدفق', openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'يعتمد على حزم SDK من أطراف ثالثة أو قياس يدوي',
          },
        ],
      },
      {
        category: GROUPS.gateway,
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: 'حواجز الحماية', openlit: 'داخل البوابة', competitor: false },
        ],
      },
      {
        category: GROUPS.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: GROUPS.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'كنت تحتاج إلى تكلفة كل تشغيل للوكيل وعائد كل وكيل، لا إلى تكلفة كل تتبع فقط',
        'أردت قراءة بيانات القياس حيث هي بالفعل في ClickHouse أو Tempo أو Prometheus أو Loki',
        'أردت بوابة بميزانيات وتخزين مؤقت ومسارات بديلة وحواجز حماية إلى جانب تتبعاتك',
        'أردت التقييمات والتجارب ومجموعات البيانات في نسخة الاستضافة الذاتية المجانية',
      ],
      chooseCompetitor: [
        'أردت سحابة مُدارة يمكنك التسجيل فيها اليوم (OpenLIT Cloud على قائمة انتظار)',
        'كان عملك الأساسي يتمحور حول التعليق البشري والتصنيف وحلقات الملاحظات',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'مقارنة OpenLIT وHelicone',
    description:
      'مقارنة OpenLIT وHelicone: بديل Helicone بتكلفة كل وكيل وعائده وتقييمات وتجارب. يعتمد على SDK، ويُستضاف ذاتيًا مجانًا، ولا يحتاج إلى وكيل شبكة (proxy).',
    heroHeadline: 'مقارنة OpenLIT وHelicone: بديل Helicone الذي يسعّر كل تشغيل للوكيل',
    heroSubheadline: `أداة Helicone بوابة تسجّل الطلبات أثناء مرورها عبرها. أما OpenLIT فيسعّر كل استدعاء وكل تشغيل للوكيل من خلال SDK أو بوابته الخاصة أو المخازن التي تشغّلها بالفعل، ويربط كل تشغيل بنتيجته ليُظهر عائد كل وكيل. ${DETAILS}`,
    features: [
      {
        category: GROUPS.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: 'يعمل دون proxy', openlit: true, competitor: false },
          { name: 'قياس قائم على SDK', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: 'لكل طلب أو جلسة' },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'نقاط النهاية المتوافقة مع OpenAI فقط',
          },
        ],
      },
      {
        category: GROUPS.gateway,
        features: [
          { name: 'بوابة متوافقة مع OpenAI وAnthropic', openlit: true, competitor: true },
          { name: 'تخزين الطلبات مؤقتًا', openlit: true, competitor: true },
          { name: 'تحديد المعدل وإدارة المفاتيح', openlit: true, competitor: true },
        ],
      },
      {
        category: GROUPS.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'أساسية' },
        ],
      },
      {
        category: GROUPS.teams,
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'كنت تحتاج إلى تكلفة كل تشغيل للوكيل وعائد كل وكيل، لا إلى تكلفة كل طلب فقط',
        'أردت قياس الاستدعاءات دون تمرير كل منها عبر proxy',
        'كنت تستخدم واجهات API غير متوافقة مع OpenAI (مثل SDK الأصلي من Anthropic وBedrock وVertex AI)',
        'أردت التقييمات والتجارب ومجموعات البيانات إلى جانب بيانات التكلفة',
        READ_STORES,
      ],
      chooseCompetitor: [
        'كنت تحتاج فقط إلى بوابة تسجّل الطلبات، وتُعَدّ بتغيير عنوان URL الأساسي للمزوّد',
        'كان فريقك يمرر طلباته عبر Helicone بالفعل',
        'أردت بوابة مستضافة بدلًا من تشغيلها بنفسك',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'مقارنة OpenLIT وLangSmith',
    description:
      'مقارنة OpenLIT وLangSmith: بديل LangSmith باستضافة ذاتية ورخصة Apache 2.0. قارن التتبع وتكلفة كل وكيل وعائده والتقييمات وإدارة المطالبات والأسعار والارتباط بالمورّد.',
    heroHeadline: 'مقارنة OpenLIT وLangSmith: بديل باستضافة ذاتية يُظهر عائد كل وكيل',
    heroSubheadline: `يوفّر LangSmith التتبع والتقييم في منصة مملوكة لشركة LangChain. أما OpenLIT فيعمل مع أي إطار عمل أو مزوّد، ويُستضاف ذاتيًا مجانًا برخصة Apache 2.0، ويُظهر تكلفة كل تشغيل للوكيل وما يعود به. ${DETAILS}`,
    features: [
      {
        category: GROUPS.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: 'خطة Enterprise فقط' },
          {
            name: 'غير مقيّد بإطار عمل',
            openlit: true,
            competitor: 'مدمج في LangChain؛ وغيره عبر SDK',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'عبر أغلفة LangChain في المقام الأول',
          },
        ],
      },
      {
        category: GROUPS.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          {
            name: 'ساحة تجريب المطالبات',
            openlit: 'حتى 4 نماذج جنبًا إلى جنب',
            competitor: true,
          },
          { name: 'إدارة مجموعات بيانات التقييم', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.pricing,
        features: [
          {
            name: 'الخطة المجانية',
            openlit: 'تتبعات بلا حدود (استضافة ذاتية)',
            competitor: '5,000 تتبع شهريًا',
          },
          { name: 'البدء دون بطاقة ائتمان', openlit: true, competitor: false },
          { name: ROWS.freeSelf, openlit: true, competitor: false },
          {
            name: 'ملكية البيانات',
            openlit: 'كاملة (استضافة ذاتية)',
            competitor: 'سحابة LangChain',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'لم تكن تستخدم LangChain وأردت تتبعًا يعمل مع أي إطار عمل أو مزوّد',
        'كنت تحتاج إلى الاستضافة الذاتية لخصوصية البيانات أو الامتثال أو ضبط التكلفة دون خطة Enterprise',
        'كنت تحتاج إلى تكلفة كل تشغيل للوكيل وعائد كل وكيل لتُظهر للإدارة المالية مردود الذكاء الاصطناعي',
        'أردت تتبعات بلا حدود على بنية تحتية تستضيفها ذاتيًا، دون أي تكلفة ترخيص',
        READ_STORES,
      ],
      chooseCompetitor: [
        'كان وكلاؤك مبنيين على LangChain أو LangGraph وأردت تتبعًا يُعدّه إطار العمل نيابةً عنك',
        'أردت ساحة تجريب المطالبات ومجموعات البيانات من LangSmith لتطبيقات LangChain لديك',
        'أردت خدمة سحابية مُدارة بدلًا من تشغيل المنصة بنفسك',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'مقارنة OpenLIT وDatadog LLM Observability',
    description:
      'مقارنة OpenLIT وDatadog LLM Observability: سعّر كل تشغيل للوكيل، واعرف عائد كل وكيل، وأضف التقييمات وحواجز الحماية. استضافة ذاتية مجانية برخصة Apache 2.0.',
    heroHeadline: 'مقارنة OpenLIT وDatadog: بديل Datadog LLM Observability الذي يُظهر عائد كل وكيل',
    heroSubheadline: `تقدّم Datadog منصة ملاحظة عامة، ومراقبة LLM فيها إضافة مدفوعة تتطلب وجود Datadog لديك. أما OpenLIT فمبني لتكلفة الذكاء الاصطناعي وعائده: يسعّر كل تشغيل للوكيل، ويُظهر عائد كل وكيل، ويُستضاف ذاتيًا مجانًا. ${DETAILS}`,
    features: [
      {
        category: GROUPS.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: false },
          {
            name: 'مبني خصيصًا لتكلفة الذكاء الاصطناعي وعائده',
            openlit: true,
            competitor: false,
          },
          { name: ROWS.freeSelf, openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'عدد محدود من مزوّدي LLM مدعوم مباشرةً',
          },
        ],
      },
      {
        category: 'الجودة والتحكم',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'أساسية (LLM محكِّمًا)' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          {
            name: 'لوحات جاهزة لتكلفة الذكاء الاصطناعي',
            openlit: true,
            competitor: 'تتطلب إعدادًا / إضافة',
          },
          {
            name: 'ملاحظة موحّدة للبنية التحتية وAPM وLLM',
            openlit: false,
            competitor: true,
          },
        ],
      },
      {
        category: GROUPS.pricing,
        features: [
          { name: 'استضافة ذاتية مجانية', openlit: true, competitor: false },
          { name: 'بلا رسوم برنامج مراقبة لكل مضيف', openlit: true, competitor: false },
          {
            name: 'بلا فوترة حسب الاستخدام (استضافة ذاتية)',
            openlit: true,
            competitor: false,
          },
          {
            name: 'تكلفة ملاحظة LLM',
            openlit: 'مجانًا (استضافة ذاتية)',
            competitor: 'إضافة مدفوعة حسب الاستخدام فوق اشتراك Datadog',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'أردت تكلفة الذكاء الاصطناعي وعائد كل وكيل دون الدفع مقابل منصة APM عامة',
        'كنت تحتاج إلى الاستضافة الذاتية لخصوصية البيانات أو الامتثال أو لتجنب رسوم المضيفين والاستخدام',
        'أردت المطالبات والتقييمات والتجارب والبوابة في المنتج نفسه مع بيانات التكلفة',
        'أردت منصة برخصة Apache 2.0 تشغّلها وتحتفظ بها دون عقد مع مورّد',
        READ_STORES,
      ],
      chooseCompetitor: [
        'كنت تدفع مقابل Datadog بالفعل وتريد تتبعات LLM في الحساب نفسه مع APM والسجلات والبنية التحتية',
        'كنت تحتاج إلى مورّد مستضاف بتغطية SOC 2 وHIPAA وعقد دعم',
        'أردت تنبيهات موحّدة عبر LLM وAPM والبنية التحتية والسجلات في منصة واحدة لديك بالفعل',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'مقارنة OpenLIT وArize Phoenix',
    description:
      'مقارنة OpenLIT وArize Phoenix: بديل Phoenix برخصة Apache 2.0، بتتبعات مستضافة ذاتيًا وتكلفة كل وكيل وعائده وتقييمات ومطالبات وحواجز حماية وبوابة.',
    heroHeadline: 'مقارنة OpenLIT وArize Phoenix: بديل يُظهر تكلفة كل وكيل وعائده',
    heroSubheadline: `كلاهما يتتبع تطبيقات LLM ويجري التقييمات ويُستضاف ذاتيًا. يصدر OpenLIT برخصة Apache 2.0، ويسعّر كل تشغيل للوكيل، ويُظهر عائد كل وكيل، ويضيف بوابة وتجارب ومجموعات بيانات. ويركّز Phoenix على تتبع OpenInference ومسارات التقييم برخصة Elastic License 2.0. ${DETAILS}`,
    features: [
      {
        category: GROUPS.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'عبر التتبعات' },
        ],
      },
      {
        category: GROUPS.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: 'موجّهة للتقييم / ساحة التجريب' },
          { name: ROWS.judges, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'كنت تحتاج إلى Apache 2.0 بدلًا من Elastic License 2.0 لأسباب الامتثال أو إعادة التوزيع',
        'كنت تحتاج إلى تكلفة كل تشغيل للوكيل وعائد كل وكيل، لا إلى التتبعات ودرجات التقييم فقط',
        'أردت بوابة بميزانيات وتخزين مؤقت وحواجز حماية في المنتج نفسه',
        READ_STORES,
      ],
      chooseCompetitor: [
        'كانت Elastic License 2.0 مقبولة لدى فريقك القانوني وأردت أدوات التتبع والتقييم في Phoenix',
        'كان عملك يتمحور حول OpenInference ودفاتر Phoenix وتجارب التقييم فيه',
        'كنت تستخدم Arize بالفعل لمراقبة نماذج تعلّم الآلة',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'مقارنة OpenLIT وComet Opik',
    description:
      'مقارنة OpenLIT وComet Opik: منصتان للوكلاء برخصة Apache 2.0. يضيف OpenLIT تكلفة كل وكيل وعائده، مع ميزانيات وتخزين مؤقت وحواجز حماية في بوابته.',
    heroHeadline: 'مقارنة OpenLIT وComet Opik: بديل Opik الذي يُظهر تكلفة كل وكيل وعائده',
    heroSubheadline: `مشروع Opik لتتبع LLM وتقييمه يصدر برخصة Apache 2.0 عن Comet، الشركة المختصة بتتبع تجارب تعلّم الآلة. ويصدر OpenLIT أيضًا برخصة Apache 2.0 ويُستضاف ذاتيًا، ويركّز على تكلفة كل تشغيل للوكيل وعائد كل وكيل، مع بوابة تطبّق الميزانيات والتخزين المؤقت وحواجز الحماية. ${DETAILS}`,
    features: [
      {
        category: GROUPS.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.cloud, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'عبر التتبعات / التجارب' },
        ],
      },
      {
        category: GROUPS.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judges, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: GROUPS.teams,
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        'كنت تحتاج إلى تكلفة كل تشغيل للوكيل وعائد كل وكيل إلى جانب تتبعاتك وتقييماتك',
        'أردت بوابة بميزانيات وتخزين مؤقت ومسارات بديلة وحواجز حماية في المنتج نفسه',
        READ_STORES,
        'أردت لوحات Grafana لديك إلى جانب بيانات تكلفة الذكاء الاصطناعي',
      ],
      chooseCompetitor: [
        'كنت تستخدم Comet ML بالفعل لتتبع التجارب وتريد تقييمات Opik في الحساب نفسه',
        'كانت حاجتك الأساسية هي التتبع والتقييم، دون تقارير التكلفة والعائد',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'مقارنة OpenLIT وBraintrust',
    description:
      'مقارنة OpenLIT وBraintrust: بديل Braintrust لتقييم الوكلاء والتجارب وتتبع التكلفة، مع عائد كل وكيل. رخصة Apache 2.0 واستضافة ذاتية مجانية.',
    heroHeadline: 'مقارنة OpenLIT وBraintrust: بديل باستضافة ذاتية يُظهر عائد كل وكيل',
    heroSubheadline: `منتج Braintrust خدمة مُدارة للمطالبات ومجموعات البيانات وتجارب التقييم. أما OpenLIT فمنصة برخصة Apache 2.0 تستضيفها ذاتيًا مجانًا، وتجمع التقييمات والتجارب ومجموعات البيانات والمطالبات إلى جانب تكلفة كل تشغيل للوكيل وعائد كل وكيل. ${DETAILS}`,
    features: [
      {
        category: GROUPS.deploy,
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'تجارية / السحابة أولًا' },
          { name: ROWS.selfHost, openlit: true, competitor: 'محدودة / تجارية' },
          { name: ROWS.freeSelf, openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: GROUPS.roi,
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: 'عبر SDK / التكاملات' },
        ],
      },
      {
        category: GROUPS.quality,
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judges, openlit: true, competitor: true },
          { name: 'مجموعات البيانات والتجارب', openlit: true, competitor: true },
        ],
      },
      {
        category: 'الأسعار والبيانات',
        features: [
          { name: 'استضافة ذاتية مجانية', openlit: true, competitor: false },
          {
            name: 'بقاء البيانات على بنيتك التحتية',
            openlit: 'كامل (استضافة ذاتية)',
            competitor: 'السحابة افتراضيًا',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'كنت تحتاج إلى منظومة مستضافة ذاتيًا برخصة Apache 2.0 للامتثال أو ضبط التكلفة',
        'أردت التقييمات والتجارب إلى جانب تكلفة كل تشغيل للوكيل وعائد كل وكيل',
        'أردت بوابة بميزانيات وتخزين مؤقت وحواجز حماية في المنتج نفسه',
        'أردت استخدامًا بلا حدود باستضافة ذاتية، دون تسعير SaaS لكل تتبع',
      ],
      chooseCompetitor: [
        'أردت منتجًا سحابيًا مُدارًا لتجارب التقييم ومجموعات البيانات',
        'لم تكن الاستضافة الذاتية والرخصة المتساهلة من متطلباتك',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'مقارنة OpenLIT وOpenLLMetry',
    description:
      'مقارنة OpenLIT وOpenLLMetry: الثانية مكتبة قياس، أما OpenLIT فمنصة مستضافة ذاتيًا بتكلفة كل وكيل وعائده وتتبع وتقييمات وحواجز حماية.',
    heroHeadline: 'مقارنة OpenLIT وOpenLLMetry: منصة كاملة، لا مكتبة قياس فقط',
    heroSubheadline: `مكتبة القياس OpenLLMetry (من Traceloop) ترسل تتبعات LLM إلى نظام خلفي تشغّله أنت. أما OpenLIT فمنصة كاملة مستضافة ذاتيًا: تسعّر كل تشغيل للوكيل، وتُظهر عائد كل وكيل، وتشمل واجهة وتقييمات وتجارب ومطالبات وبوابة. وتستقبل أيضًا التتبعات التي ترسلها OpenLLMetry. ${DETAILS}`,
    features: [
      {
        category: 'ما هي',
        features: [
          {
            name: 'الفئة',
            openlit: 'منصة لتكلفة الذكاء الاصطناعي وعائده + SDK',
            competitor: 'مكتبة قياس',
          },
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0 (SDK)' },
          { name: 'واجهة منتج باستضافة ذاتية', openlit: true, competitor: false },
          {
            name: 'تتطلب نظامًا خلفيًا منفصلًا',
            openlit: 'اختياري (يأتي بمخزنه الخاص)',
            competitor: true,
          },
        ],
      },
      {
        category: GROUPS.tracing,
        features: [
          { name: 'قياس استدعاءات LLM تلقائيًا', openlit: true, competitor: true },
          { name: 'سمات التوكنات / التكلفة على الامتدادات', openlit: true, competitor: true },
          { name: 'واجهة تتبعات مدمجة', openlit: true, competitor: false },
          { name: 'لوحات مدمجة', openlit: true, competitor: false },
        ],
      },
      {
        category: 'ميزات المنصة',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.judges, openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: 'التشغيل البيني',
        features: [
          {
            name: 'إمكانية إرسال التتبعات إلى OpenLIT',
            openlit: 'لا ينطبق (هو المنصة نفسها)',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: 'ترسل إلى نظامك الخلفي' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'أردت واجهة مستضافة ذاتيًا للتتبعات والتكاليف والتقييمات والمطالبات، لا SDK فقط',
        'كنت تحتاج إلى تكلفة كل تشغيل للوكيل وعائد كل وكيل جاهزين من البداية',
        'كنت تفضّل منصة واحدة برخصة Apache 2.0 تشمل القياس والنظام الخلفي',
        'أردت جلب التتبعات من OpenLLMetry أو من أدوات قياس أخرى إلى OpenLIT',
      ],
      chooseCompetitor: [
        'كنت تحتاج إلى مكتبة قياس فقط ولديك نظام خلفي للتتبع بالفعل',
        'كنت توحّد القياس عبر الخدمات على Traceloop/OpenLLMetry',
        'لم تكن تحتاج إلى واجهة منتج للمطالبات أو التقييمات أو التكلفة',
      ],
    },
  },
}

/** The questions under a comparison. `license` is the comparison's license row. */
export function COMPARE_FAQ(
  c: Competitor,
  license?: Competitor['features'][number]['features'][number]
) {
  const name = c.name
  const text = (v: boolean | string) =>
    v === true ? 'رخصة متساهلة' : v === false ? PROPRIETARY : v
  const faq = [
    {
      question: `ما الفرق بين OpenLIT و${name}؟`,
      answer: c.heroSubheadline.replace(DETAILS, '').trim(),
    },
    {
      question: `متى أختار OpenLIT بدلًا من ${name}؟`,
      answer: `اختر OpenLIT إذا: ${c.summary.chooseOpenlit.map(sentence).join('؛ ')}.`,
    },
    {
      question: `متى أختار ${name} بدلًا من OpenLIT؟`,
      answer: `اختر ${name} إذا: ${c.summary.chooseCompetitor.map(sentence).join('؛ ')}.`,
    },
  ]
  if (license) {
    faq.push({
      question: `ما الرخصة التي يستخدمها ${name}؟`,
      answer: `رخصة ${name}: ${text(license.competitor)}.${c.openSourceUrl ? ` المصدر: ${c.openSourceUrl}.` : ''} رخصة OpenLIT: ${text(license.openlit)}، مع استضافة ذاتية مجانية. المصدر: https://github.com/openlit/openlit.`,
    })
  }
  return faq
}
