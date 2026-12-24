import { sentence, type Competitor, type CompetitorCopy } from '@/data/comparisons'

/**
 * The /compare pages in Urdu (/ur/compare/<slug>), keyed by slug. Same shape
 * and same facts as data/comparisons.ts: every category and feature row in the
 * same order. Product and company names stay as they are.
 */

/** Rows several comparisons share, in Urdu. */
const ROWS = {
  tokens: 'ٹوکن کے استعمال کی ٹریکنگ',
  cost: 'فی درخواست لاگت',
  runCost: 'ہر ایجنٹ رن کی لاگت',
  roi: 'ہر ایجنٹ کا ROI (لاگت کے مقابلے میں نتیجے کی قدر)',
  savings: 'بچت کے مواقع، رقم کے حساب سے ترتیب میں',
  pricing: 'ماڈلز کی اپنی قیمتیں مقرر کرنا',
  latency: 'لیٹنسی / p95 میٹرکس',
  logging: 'پرامپٹ اور جواب کی لاگنگ',
  sdk60: '60+ LLMs، فریم ورکس اور ویکٹر DBs کے لیے SDK کی خودکار انسٹرومنٹیشن',
  broad: 'بہت سے LLMs اور فریم ورکس کی خودکار انسٹرومنٹیشن',
  stores: 'آپ کے موجودہ اسٹورز کے ساتھ چلتا ہے (ClickHouse، Tempo، Prometheus، Loki)',
  gateway: 'بجٹ، کیشنگ اور فال بیک والا گیٹ وے',
  prompts: 'پرامپٹ مینجمنٹ (ورژن کے ساتھ)',
  agentView: 'ایجنٹ گراف اور گفتگو کا منظر',
  experiments: 'تجربات اور ڈیٹا سیٹس',
  orgs: 'ادارے کا انتظام',
  grafana: 'Grafana ڈیش بورڈز کا امپورٹ',
  license: 'لائسنس',
  selfHost: 'خود ہوسٹ کیا جا سکتا ہے',
  managed: 'مینیجڈ کلاؤڈ',
  evals: 'جانچ',
  judge: 'جانچ (LLM بطور جج)',
}

const PER_TRACE = 'فی ٹریس'
const CLOUD_ENT = 'Cloud اور انٹرپرائز'
const WAITLIST = 'ویٹ لسٹ'
const PRESETS = '42 پری سیٹس'
const PROPRIETARY = 'ملکیتی'

const READ_STORES =
  'آپ ClickHouse، Tempo، Prometheus یا Loki میں پہلے سے محفوظ ٹیلی میٹری پڑھنا چاہتے ہیں'

export const COMPETITOR_WORDS: Record<string, CompetitorCopy> = {
  'openlit-vs-langfuse': {
    name: 'Langfuse',
    tagline: 'OpenLIT بمقابلہ Langfuse',
    description:
      'OpenLIT بمقابلہ Langfuse: دونوں مفت خود ہوسٹ ہوتے ہیں۔ OpenLIT میں ہر ایجنٹ کی لاگت اور ROI، گیٹ وے، گارڈ ریلز اور تجربات بھی ہیں۔ دیکھیں کون سا کب چنیں۔',
    heroHeadline: 'OpenLIT بمقابلہ Langfuse: ایسا متبادل جو ہر ایجنٹ کا ROI دکھائے',
    heroSubheadline:
      'دونوں LLM ایپس کی ٹریسنگ کرتے ہیں، جانچ چلاتے ہیں اور مفت خود ہوسٹ ہوتے ہیں۔ Langfuse کا مرکز ٹریسنگ، پرامپٹس اور اینوٹیشن ہے۔ OpenLIT ہر ایجنٹ رن کی لاگت نکالتا ہے، اسے اس کے نتیجے سے جوڑتا ہے اور ہر ایجنٹ کا ROI دکھاتا ہے، اور گیٹ وے، جانچ، تجربات اور ڈیٹا سیٹس اسی میں شامل ہیں۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'ڈیپلائمنٹ',
        features: [
          {
            name: ROWS.license,
            openlit: 'Apache 2.0',
            competitor: 'MIT (بنیادی حصہ) + EE (انٹرپرائز)',
          },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.managed, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: 'اسٹریمنگ سپورٹ', openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'تھرڈ پارٹی SDKs یا ہاتھ سے انسٹرومنٹیشن پر منحصر',
          },
        ],
      },
      {
        category: 'گیٹ وے',
        features: [
          { name: ROWS.gateway, openlit: true, competitor: false },
          { name: 'گارڈ ریلز', openlit: 'گیٹ وے میں', competitor: false },
        ],
      },
      {
        category: 'معیار',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: 'ٹیمیں',
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ کو صرف فی ٹریس لاگت نہیں، ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI چاہیے',
        'آپ ٹیلی میٹری وہیں پڑھنا چاہتے ہیں جہاں وہ پہلے سے ہے: ClickHouse، Tempo، Prometheus یا Loki میں',
        'آپ کو ٹریسز کے ساتھ بجٹ، کیشنگ، فال بیک اور گارڈ ریلز والا گیٹ وے چاہیے',
        'آپ کو جانچ، تجربات اور ڈیٹا سیٹس مفت سیلف ہوسٹڈ ایڈیشن میں چاہییں',
      ],
      chooseCompetitor: [
        'آپ کو ایسا مینیجڈ کلاؤڈ چاہیے جس میں آج ہی سائن اپ کر سکیں (OpenLIT Cloud ابھی ویٹ لسٹ پر ہے)',
        'آپ کا بنیادی کام انسانی اینوٹیشن، لیبلنگ اور فیڈبیک لوپس کے گرد ہے',
      ],
    },
  },
  'openlit-vs-helicone': {
    name: 'Helicone',
    tagline: 'OpenLIT بمقابلہ Helicone',
    description:
      'OpenLIT بمقابلہ Helicone: ہر ایجنٹ کی لاگت اور ROI، جانچ اور تجربات والا Helicone کا متبادل۔ SDK پر مبنی، مفت خود ہوسٹ کریں، پراکسی کی ضرورت نہیں۔',
    heroHeadline: 'OpenLIT بمقابلہ Helicone: ایسا متبادل جو ہر ایجنٹ رن کی لاگت بتائے',
    heroSubheadline:
      'Helicone ایک گیٹ وے ہے جو گزرتی ہوئی درخواستوں کو لاگ کرتا ہے۔ OpenLIT اپنے SDK، اپنے گیٹ وے یا آپ کے موجودہ اسٹورز سے ہر کال اور ہر ایجنٹ رن کی لاگت نکالتا ہے، اور ہر رن کو اس کے نتیجے سے جوڑ کر ہر ایجنٹ کا ROI دکھاتا ہے۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'ڈیپلائمنٹ',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: 'پراکسی کے بغیر چلتا ہے', openlit: true, competitor: false },
          { name: 'SDK پر مبنی انسٹرومنٹیشن', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: 'فی درخواست یا سیشن' },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'صرف OpenAI سے مطابقت رکھنے والے اینڈ پوائنٹس',
          },
        ],
      },
      {
        category: 'گیٹ وے',
        features: [
          {
            name: 'OpenAI اور Anthropic سے مطابقت رکھنے والا گیٹ وے',
            openlit: true,
            competitor: true,
          },
          { name: 'درخواستوں کی کیشنگ', openlit: true, competitor: true },
          { name: 'ریٹ لمٹس اور کلیدوں کا انتظام', openlit: true, competitor: true },
        ],
      },
      {
        category: 'معیار',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'بنیادی' },
        ],
      },
      {
        category: 'ٹیمیں',
        features: [
          { name: ROWS.orgs, openlit: true, competitor: true },
          { name: ROWS.grafana, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ کو صرف فی درخواست لاگت نہیں، ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI چاہیے',
        'آپ ہر کال کو پراکسی سے گزارے بغیر ناپنا چاہتے ہیں',
        'آپ ایسی APIs استعمال کرتے ہیں جو OpenAI سے مطابقت نہیں رکھتیں (Anthropic کا اپنا SDK، Bedrock، Vertex AI وغیرہ)',
        'آپ کو لاگت کے ڈیٹا کے ساتھ جانچ، تجربات اور ڈیٹا سیٹس چاہییں',
        READ_STORES,
      ],
      chooseCompetitor: [
        'آپ کو صرف درخواستیں لاگ کرنے والا گیٹ وے چاہیے، جو پرووائیڈر کا base URL بدلنے سے لگ جائے',
        'آپ کی ٹیم پہلے سے اپنی ٹریفک Helicone سے گزارتی ہے',
        'آپ گیٹ وے خود چلانے کے بجائے ہوسٹڈ گیٹ وے چاہتے ہیں',
      ],
    },
  },
  'openlit-vs-langsmith': {
    name: 'LangSmith',
    tagline: 'OpenLIT بمقابلہ LangSmith',
    description:
      'OpenLIT بمقابلہ LangSmith: سیلف ہوسٹڈ، Apache 2.0 متبادل۔ ٹریسنگ، ہر ایجنٹ کی لاگت اور ROI، جانچ، پرامپٹ مینجمنٹ، قیمت اور لاک اِن کا موازنہ۔',
    heroHeadline: 'OpenLIT بمقابلہ LangSmith: سیلف ہوسٹڈ متبادل، ہر ایجنٹ کے ROI کے ساتھ',
    heroSubheadline:
      'LangSmith، LangChain کا ملکیتی ٹریسنگ اور جانچ پلیٹ فارم ہے۔ OpenLIT کسی بھی فریم ورک یا پرووائیڈر کے ساتھ چلتا ہے، Apache 2.0 کے تحت مفت خود ہوسٹ ہوتا ہے، اور دکھاتا ہے کہ ہر ایجنٹ رن پر کتنی لاگت آئی اور اس نے کیا لوٹایا۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'ڈیپلائمنٹ',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: 'صرف انٹرپرائز پلان میں' },
          {
            name: 'کسی ایک فریم ورک کا پابند نہیں',
            openlit: true,
            competitor: 'LangChain کے لیے بلٹ اِن؛ باقی SDK کے ذریعے',
          },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'زیادہ تر LangChain ریپرز کے ذریعے',
          },
        ],
      },
      {
        category: 'معیار',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.evals, openlit: PRESETS, competitor: true },
          { name: 'پرامپٹ پلے گراؤنڈ', openlit: '4 ماڈلز تک ساتھ ساتھ', competitor: true },
          { name: 'جانچ کے لیے ڈیٹا سیٹس کا انتظام', openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: 'قیمت',
        features: [
          {
            name: 'مفت پلان',
            openlit: 'لامحدود ٹریسز (سیلف ہوسٹڈ)',
            competitor: 'ماہانہ 5,000 ٹریسز',
          },
          { name: 'شروع کرنے کو کریڈٹ کارڈ نہیں چاہیے', openlit: true, competitor: false },
          { name: 'مفت سیلف ہوسٹڈ پلان', openlit: true, competitor: false },
          {
            name: 'ڈیٹا کی ملکیت',
            openlit: 'مکمل (سیلف ہوسٹڈ)',
            competitor: 'LangChain کا کلاؤڈ',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ LangChain پر نہیں ہیں اور ایسی ٹریسنگ چاہتے ہیں جو کسی بھی فریم ورک یا پرووائیڈر کے ساتھ چلے',
        'آپ کو ڈیٹا کی پرائیویسی، کمپلائنس یا لاگت پر کنٹرول کے لیے انٹرپرائز پلان کے بغیر خود ہوسٹ کرنا ہے',
        'آپ کو ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI چاہیے، تاکہ فنانس کو دکھا سکیں کہ آپ کا AI کیا لوٹاتا ہے',
        'آپ اپنے انفراسٹرکچر پر لامحدود ٹریسز چاہتے ہیں، لائسنس کی کسی لاگت کے بغیر',
        READ_STORES,
      ],
      chooseCompetitor: [
        'آپ کے ایجنٹس LangChain یا LangGraph پر بنے ہیں اور آپ ایسی ٹریسنگ چاہتے ہیں جو فریم ورک خود لگا دے',
        'آپ اپنی LangChain ایپس کے لیے LangSmith کا پرامپٹ پلے گراؤنڈ اور ڈیٹا سیٹس چاہتے ہیں',
        'آپ پلیٹ فارم خود چلانے کے بجائے مینیجڈ کلاؤڈ سروس چاہتے ہیں',
      ],
    },
  },
  'openlit-vs-datadog': {
    name: 'Datadog LLM Observability',
    tagline: 'OpenLIT بمقابلہ Datadog LLM Observability',
    description:
      'OpenLIT بمقابلہ Datadog LLM Observability: ہر ایجنٹ رن کی لاگت، ہر ایجنٹ کا ROI، جانچ اور گارڈ ریلز۔ Apache 2.0 کے تحت مفت خود ہوسٹ کریں۔',
    heroHeadline: 'OpenLIT بمقابلہ Datadog: LLM Observability کا متبادل، ہر ایجنٹ کے ROI کے ساتھ',
    heroSubheadline:
      'Datadog ایک عمومی آبزرویبلٹی پلیٹ فارم ہے؛ اس کی LLM مانیٹرنگ ایک ادا شدہ ایڈ آن ہے جس کے لیے پہلے سے Datadog ہونا ضروری ہے۔ OpenLIT خاص AI کی لاگت اور ROI کے لیے بنا ہے: یہ ہر ایجنٹ رن کی لاگت نکالتا ہے، ہر ایجنٹ کا ROI دکھاتا ہے اور مفت خود ہوسٹ ہوتا ہے۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'ڈیپلائمنٹ',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: PROPRIETARY },
          { name: ROWS.selfHost, openlit: true, competitor: false },
          { name: 'خاص AI کی لاگت اور ROI کے لیے بنا ہوا', openlit: true, competitor: false },
          { name: 'مفت سیلف ہوسٹڈ پلان', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
          { name: ROWS.pricing, openlit: true, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          {
            name: ROWS.sdk60,
            openlit: true,
            competitor: 'محدود LLM پرووائیڈرز کی بلٹ اِن سپورٹ',
          },
        ],
      },
      {
        category: 'معیار اور کنٹرول',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.evals, openlit: PRESETS, competitor: 'بنیادی (LLM بطور جج)' },
          { name: ROWS.gateway, openlit: true, competitor: false },
          {
            name: 'AI لاگت کے تیار ڈیش بورڈز',
            openlit: true,
            competitor: 'سیٹ اپ / ایڈ آن درکار',
          },
          {
            name: 'انفرا + APM + LLM آبزرویبلٹی ایک ساتھ',
            openlit: false,
            competitor: true,
          },
        ],
      },
      {
        category: 'قیمت',
        features: [
          { name: 'مفت سیلف ہوسٹڈ', openlit: true, competitor: false },
          { name: 'فی ہوسٹ ایجنٹ کی کوئی فیس نہیں', openlit: true, competitor: false },
          {
            name: 'استعمال کے حساب سے کوئی بل نہیں (سیلف ہوسٹڈ)',
            openlit: true,
            competitor: false,
          },
          {
            name: 'LLM آبزرویبلٹی کی لاگت',
            openlit: '$0 (سیلف ہوسٹڈ)',
            competitor: 'Datadog سبسکرپشن کے اوپر، استعمال کے حساب سے ادا شدہ ایڈ آن',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ عمومی APM پلیٹ فارم کے پیسے دیے بغیر AI کی لاگت اور ہر ایجنٹ کا ROI چاہتے ہیں',
        'آپ کو ڈیٹا کی پرائیویسی یا کمپلائنس کے لیے، یا فی ہوسٹ اور استعمال کی فیس سے بچنے کے لیے خود ہوسٹ کرنا ہے',
        'آپ کو پرامپٹس، جانچ، تجربات اور گیٹ وے اسی پروڈکٹ میں چاہییں جس میں لاگت کا ڈیٹا ہے',
        'آپ ایسا Apache 2.0 پلیٹ فارم چاہتے ہیں جسے کسی کمپنی سے معاہدے کے بغیر چلا اور رکھ سکیں',
        READ_STORES,
      ],
      chooseCompetitor: [
        'آپ پہلے سے Datadog کے پیسے دیتے ہیں اور LLM ٹریسز اسی اکاؤنٹ میں چاہتے ہیں جس میں APM، لاگز اور انفراسٹرکچر ہیں',
        'آپ کو SOC 2 اور HIPAA کوریج اور سپورٹ معاہدے والی ہوسٹڈ کمپنی چاہیے',
        'آپ LLM، APM، انفراسٹرکچر اور لاگز کے الرٹس ایک ہی موجودہ پلیٹ فارم میں چاہتے ہیں',
      ],
    },
  },
  'openlit-vs-arize-phoenix': {
    name: 'Arize Phoenix',
    tagline: 'OpenLIT بمقابلہ Arize Phoenix',
    description:
      'OpenLIT بمقابلہ Arize Phoenix: Apache 2.0 متبادل، سیلف ہوسٹڈ ٹریسز، ہر ایجنٹ کی لاگت اور ROI، جانچ، پرامپٹس، گارڈ ریلز اور گیٹ وے کے ساتھ۔',
    heroHeadline: 'OpenLIT بمقابلہ Arize Phoenix: متبادل، ہر ایجنٹ کی لاگت اور ROI کے ساتھ',
    heroSubheadline:
      'دونوں LLM ایپس کی ٹریسنگ کرتے ہیں، جانچ چلاتے ہیں اور خود ہوسٹ ہوتے ہیں۔ OpenLIT کا لائسنس Apache 2.0 ہے، یہ ہر ایجنٹ رن کی لاگت نکالتا ہے، ہر ایجنٹ کا ROI دکھاتا ہے، اور اس میں گیٹ وے، تجربات اور ڈیٹا سیٹس بھی ہیں۔ Phoenix کا مرکز OpenInference ٹریسنگ اور جانچ کے ورک فلوز ہیں، Elastic License 2.0 کے تحت۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'ڈیپلائمنٹ',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Elastic License 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.managed, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'ٹریسز کے ذریعے' },
        ],
      },
      {
        category: 'معیار',
        features: [
          {
            name: ROWS.prompts,
            openlit: true,
            competitor: 'جانچ / پلے گراؤنڈ پر مرکوز',
          },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ کو کمپلائنس یا آگے تقسیم کے لیے Elastic License 2.0 کے بجائے Apache 2.0 چاہیے',
        'آپ کو صرف ٹریسز اور جانچ کے اسکور نہیں، ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI چاہیے',
        'آپ کو بجٹ، کیشنگ اور گارڈ ریلز والا گیٹ وے اسی پروڈکٹ میں چاہیے',
        READ_STORES,
      ],
      chooseCompetitor: [
        'آپ کی لیگل ٹیم کو Elastic License 2.0 قبول ہے اور آپ Phoenix کے ٹریسنگ اور جانچ کے ٹولز چاہتے ہیں',
        'آپ کا کام OpenInference اور Phoenix نوٹ بکس / جانچ کے تجربات کے گرد ہے',
        'آپ پہلے سے ML ماڈلز کی مانیٹرنگ کے لیے Arize استعمال کرتے ہیں',
      ],
    },
  },
  'openlit-vs-comet-opik': {
    name: 'Comet Opik',
    tagline: 'OpenLIT بمقابلہ Comet Opik',
    description:
      'OpenLIT بمقابلہ Comet Opik: دو Apache 2.0 ایجنٹ پلیٹ فارمز کا موازنہ۔ OpenLIT میں ہر ایجنٹ کی لاگت اور ROI بھی ہے، اور گیٹ وے میں بجٹ، کیشنگ اور گارڈ ریلز۔',
    heroHeadline: 'OpenLIT بمقابلہ Comet Opik: متبادل، ہر ایجنٹ کی لاگت اور ROI کے ساتھ',
    heroSubheadline:
      'Opik، LLM ٹریسنگ اور جانچ کا Apache 2.0 پروجیکٹ ہے، جسے ML تجربات کی ٹریکنگ والی کمپنی Comet نے بنایا ہے۔ OpenLIT بھی Apache 2.0 ہے اور خود ہوسٹ ہوتا ہے، اور اس کا مرکز ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI ہے، ایسے گیٹ وے کے ساتھ جو بجٹ، کیشنگ اور گارڈ ریلز نافذ کرتا ہے۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'ڈیپلائمنٹ',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0' },
          { name: ROWS.selfHost, openlit: true, competitor: true },
          { name: ROWS.managed, openlit: WAITLIST, competitor: true },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: true },
          { name: ROWS.agentView, openlit: true, competitor: 'ٹریسز / تجربات کے ذریعے' },
        ],
      },
      {
        category: 'معیار',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: ROWS.experiments, openlit: true, competitor: true },
        ],
      },
      {
        category: 'ٹیمیں',
        features: [{ name: ROWS.grafana, openlit: true, competitor: false }],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ کو ٹریسز اور جانچ کے ساتھ ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI چاہیے',
        'آپ کو بجٹ، کیشنگ، فال بیک اور گارڈ ریلز والا گیٹ وے اسی پروڈکٹ میں چاہیے',
        READ_STORES,
        'آپ اپنے Grafana ڈیش بورڈز اپنے AI لاگت کے ڈیٹا کے ساتھ چاہتے ہیں',
      ],
      chooseCompetitor: [
        'آپ پہلے سے تجربات کی ٹریکنگ کے لیے Comet ML استعمال کرتے ہیں اور Opik کی جانچ اسی اکاؤنٹ میں چاہتے ہیں',
        'آپ کی اصل ضرورت ٹریسنگ اور جانچ ہے، لاگت اور ROI کی رپورٹنگ کے بغیر',
      ],
    },
  },
  'openlit-vs-braintrust': {
    name: 'Braintrust',
    tagline: 'OpenLIT بمقابلہ Braintrust',
    description:
      'OpenLIT بمقابلہ Braintrust: ایجنٹس کی جانچ، تجربات اور لاگت کی ٹریکنگ کے لیے متبادل، ہر ایجنٹ کے ROI کے ساتھ۔ Apache 2.0 اور خود ہوسٹ کرنا مفت۔',
    heroHeadline: 'OpenLIT بمقابلہ Braintrust: سیلف ہوسٹڈ متبادل، ہر ایجنٹ کے ROI کے ساتھ',
    heroSubheadline:
      'Braintrust پرامپٹس، ڈیٹا سیٹس اور جانچ کے تجربات کے لیے ایک مینیجڈ پروڈکٹ ہے۔ OpenLIT ایک Apache 2.0 پلیٹ فارم ہے جسے آپ مفت خود ہوسٹ کرتے ہیں، جہاں جانچ، تجربات، ڈیٹا سیٹس اور پرامپٹس ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کے ROI کے ساتھ ملتے ہیں۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'ڈیپلائمنٹ',
        features: [
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'کمرشل / پہلے کلاؤڈ' },
          { name: ROWS.selfHost, openlit: true, competitor: 'محدود / کمرشل' },
          { name: 'مفت سیلف ہوسٹڈ پلان', openlit: true, competitor: false },
          { name: ROWS.stores, openlit: true, competitor: false },
        ],
      },
      {
        category: 'لاگت اور ROI',
        features: [
          { name: ROWS.cost, openlit: true, competitor: true },
          { name: ROWS.runCost, openlit: true, competitor: PER_TRACE },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.savings, openlit: CLOUD_ENT, competitor: false },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: ROWS.tokens, openlit: true, competitor: true },
          { name: ROWS.latency, openlit: true, competitor: true },
          { name: ROWS.logging, openlit: true, competitor: true },
          { name: ROWS.broad, openlit: true, competitor: 'SDK / انٹیگریشنز کے ذریعے' },
        ],
      },
      {
        category: 'معیار',
        features: [
          { name: ROWS.prompts, openlit: true, competitor: true },
          { name: ROWS.judge, openlit: true, competitor: true },
          { name: 'ڈیٹا سیٹس اور تجربات', openlit: true, competitor: true },
        ],
      },
      {
        category: 'قیمت اور ڈیٹا',
        features: [
          { name: 'مفت سیلف ہوسٹڈ', openlit: true, competitor: false },
          {
            name: 'ڈیٹا آپ کے اپنے انفرا پر',
            openlit: 'مکمل (سیلف ہوسٹڈ)',
            competitor: 'ڈیفالٹ طور پر کلاؤڈ',
          },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ کو کمپلائنس یا لاگت پر کنٹرول کے لیے Apache 2.0 والا سیلف ہوسٹڈ اسٹیک چاہیے',
        'آپ کو جانچ اور تجربات ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کے ROI کے ساتھ چاہییں',
        'آپ کو بجٹ، کیشنگ اور گارڈ ریلز والا گیٹ وے اسی پروڈکٹ میں چاہیے',
        'آپ فی ٹریس SaaS قیمت کے بغیر لامحدود سیلف ہوسٹڈ استعمال چاہتے ہیں',
      ],
      chooseCompetitor: [
        'آپ جانچ کے تجربات اور ڈیٹا سیٹس کے لیے مینیجڈ کلاؤڈ پروڈکٹ چاہتے ہیں',
        'خود ہوسٹ کرنا اور آزاد شرائط والا لائسنس آپ کی ضرورت نہیں',
      ],
    },
  },
  'openlit-vs-openllmetry': {
    name: 'OpenLLMetry',
    tagline: 'OpenLIT بمقابلہ OpenLLMetry',
    description:
      'OpenLIT بمقابلہ OpenLLMetry: OpenLLMetry ایک انسٹرومنٹیشن لائبریری ہے؛ OpenLIT سیلف ہوسٹڈ پلیٹ فارم، ہر ایجنٹ کی لاگت، ROI، ٹریسنگ، جانچ اور گارڈ ریلز کے ساتھ۔',
    heroHeadline: 'OpenLIT بمقابلہ OpenLLMetry: مکمل پلیٹ فارم، صرف انسٹرومنٹیشن لائبریری نہیں',
    heroSubheadline:
      'OpenLLMetry (Traceloop کی طرف سے) ایک انسٹرومنٹیشن لائبریری ہے جو LLM ٹریسز آپ کے چلائے ہوئے بیک اینڈ کو بھیجتی ہے۔ OpenLIT ایک مکمل سیلف ہوسٹڈ پلیٹ فارم ہے: یہ ہر ایجنٹ رن کی لاگت نکالتا ہے، ہر ایجنٹ کا ROI دکھاتا ہے، اور اس میں UI، جانچ، تجربات، پرامپٹس اور گیٹ وے شامل ہیں۔ یہ OpenLLMetry کے بھیجے ہوئے ٹریسز بھی لیتا ہے۔ تفصیلی موازنہ یہ ہے۔',
    features: [
      {
        category: 'یہ کیا ہے',
        features: [
          {
            name: 'قسم',
            openlit: 'AI لاگت اور ROI پلیٹ فارم + SDK',
            competitor: 'انسٹرومنٹیشن لائبریری',
          },
          { name: ROWS.license, openlit: 'Apache 2.0', competitor: 'Apache 2.0 (SDK)' },
          { name: 'سیلف ہوسٹڈ پروڈکٹ UI', openlit: true, competitor: false },
          {
            name: 'الگ بیک اینڈ درکار',
            openlit: 'اختیاری (اپنا اسٹور ساتھ آتا ہے)',
            competitor: true,
          },
        ],
      },
      {
        category: 'ٹریسنگ',
        features: [
          { name: 'LLM کالز کی خودکار انسٹرومنٹیشن', openlit: true, competitor: true },
          { name: 'اسپینز پر ٹوکن / لاگت کے ایٹریبیوٹس', openlit: true, competitor: true },
          { name: 'ٹریسز کا بلٹ اِن UI', openlit: true, competitor: false },
          { name: 'بلٹ اِن ڈیش بورڈز', openlit: true, competitor: false },
        ],
      },
      {
        category: 'پلیٹ فارم کے فیچرز',
        features: [
          { name: ROWS.runCost, openlit: true, competitor: false },
          { name: ROWS.roi, openlit: true, competitor: false },
          { name: ROWS.judge, openlit: true, competitor: false },
          { name: ROWS.prompts, openlit: true, competitor: false },
          { name: ROWS.gateway, openlit: true, competitor: false },
        ],
      },
      {
        category: 'ایک دوسرے کے ساتھ استعمال',
        features: [
          {
            name: 'OpenLIT کو ٹریسز بھیج سکتا ہے',
            openlit: 'لاگو نہیں (یہی پلیٹ فارم ہے)',
            competitor: true,
          },
          { name: ROWS.stores, openlit: true, competitor: 'آپ کے بیک اینڈ کو بھیجتا ہے' },
        ],
      },
    ],
    summary: {
      chooseOpenlit: [
        'آپ کو صرف SDK نہیں، ٹریسز، لاگت، جانچ اور پرامپٹس کے لیے سیلف ہوسٹڈ UI چاہیے',
        'آپ کو ہر ایجنٹ رن کی لاگت اور ہر ایجنٹ کا ROI بنا بنایا چاہیے',
        'آپ ایک ہی Apache 2.0 پلیٹ فارم پسند کرتے ہیں جس میں انسٹرومنٹیشن اور بیک اینڈ دونوں ہوں',
        'آپ OpenLLMetry یا کسی اور انسٹرومنٹیشن کے ٹریسز OpenLIT میں لانا چاہتے ہیں',
      ],
      chooseCompetitor: [
        'آپ کو صرف انسٹرومنٹیشن لائبریری چاہیے اور ٹریسنگ کا بیک اینڈ پہلے سے موجود ہے',
        'آپ تمام سروسز میں Traceloop/OpenLLMetry انسٹرومنٹیشن کو معیار بنا رہے ہیں',
        'آپ کو پرامپٹ، جانچ یا لاگت کے پروڈکٹ UI کی ضرورت نہیں',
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
    v === true ? 'آزاد شرائط والا لائسنس' : v === false ? PROPRIETARY : v
  const list = (items: string[]) => items.map(sentence).join('؛ ')
  const faq = [
    {
      question: `OpenLIT اور ${name} میں کیا فرق ہے؟`,
      answer: c.heroSubheadline.replace(/\s*تفصیلی موازنہ یہ ہے۔?$/, '').trim(),
    },
    {
      question: `کب ${name} کے بجائے OpenLIT چننا چاہیے؟`,
      answer: `OpenLIT چنیں اگر: ${list(c.summary.chooseOpenlit)}۔`,
    },
    {
      question: `کب OpenLIT کے بجائے ${name} چننا چاہیے؟`,
      answer: `${name} چنیں اگر: ${list(c.summary.chooseCompetitor)}۔`,
    },
  ]
  if (license) {
    faq.push({
      question: `${name} کا لائسنس کون سا ہے؟`,
      answer: `${name}: ${text(license.competitor)}۔${c.openSourceUrl ? ` سورس کوڈ: ${c.openSourceUrl} ۔` : ''} OpenLIT: ${text(license.openlit)}، خود ہوسٹ کرنا مفت۔ سورس کوڈ: https://github.com/openlit/openlit ۔`,
    })
  }
  return faq
}
