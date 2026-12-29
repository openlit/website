import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /ur/guides and /ur/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'خریداری گائیڈز: LLM اور ایجنٹ آبزرویبلٹی (2026)',
    description:
      'خریداری گائیڈز: 2026 کے بہترین LLM اور AI ایجنٹ آبزرویبلٹی پلیٹ فارمز، لاگت کی ٹریکنگ، جانچ، سیلف ہوسٹنگ، لائسنس اور قیمت کے موازنے کے ساتھ۔',
    keywords: [
      'بہترین LLM observability ٹولز',
      'ایجنٹ آبزرویبلٹی پلیٹ فارم',
      'LLM آبزرویبلٹی کا موازنہ',
      'سیلف ہوسٹڈ LLM آبزرویبلٹی',
      'AI ایجنٹ مانیٹرنگ',
    ],
  },
  crumbs: { home: 'ہوم', guides: 'گائیڈز' },
  header: { eyebrow: 'وسائل', title: 'گائیڈز', slugEyebrow: 'گائیڈز' },
  index: {
    h1: 'LLM اور ایجنٹ آبزرویبلٹی کی خریداری گائیڈز',
    sub: 'LLM اور AI ایجنٹ آبزرویبلٹی پلیٹ فارمز ساتھ ساتھ، لائسنس، سیلف ہوسٹنگ، لاگت کی ٹریکنگ اور جانچ کے موازنے کے ساتھ۔',
    pixel: 'خریداری گائیڈز',
    allGuides: 'تمام گائیڈز',
    tools: (n: number) => `${n} ٹولز کا موازنہ`,
    updated: 'اپ ڈیٹ',
    categories: {
      label: 'قسم کے حساب سے چھانٹیں',
      all: 'تمام گائیڈز',
      buyer: 'خریداری گائیڈز',
      howto: 'طریقہ کار کی گائیڈز',
    },
    search: {
      label: 'گائیڈز میں تلاش کریں',
      placeholder: 'گائیڈز تلاش کریں',
      empty: 'اس سے ملتی کوئی گائیڈ نہیں۔ کم یا مختلف الفاظ آزمائیں۔',
      clear: 'تلاش صاف کریں',
    },
    howTo: 'طریقہ کار کی گائیڈز (انگریزی میں)',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'Claude Code کے استعمال اور لاگت کی مانیٹرنگ کیسے کریں',
        note: ' (Codex، Cursor اور OpenCode کی بھی)',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'Ollama کی مانیٹرنگ کیسے کریں',
        note: ' (ٹوکنز، لیٹنسی اور GPU میٹرکس)',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Open WebUI کی مانیٹرنگ: ٹوکن کا استعمال، لاگت اور ٹیلی میٹری',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: 'LLM ایپس کو پرامپٹ انجیکشن سے بچائیں',
        note: '',
      },
    ],
  },
  guide: {
    back: 'گائیڈز پر واپس',
    eyebrow: 'خریداری گائیڈ',
    updated: 'آخری اپ ڈیٹ',
    by: 'تحریر: OpenLIT ٹیم',
    shortAnswer: 'مختصر جواب',
    glance: 'فہرست ایک نظر میں',
    table: 'موازنے کی ٹیبل',
    cols: { tool: 'ٹول', license: 'لائسنس', selfHost: 'سیلف ہوسٹ', pricing: 'قیمت کا طریقہ' },
    bestFor: 'کس کے لیے موزوں:',
    strengths: 'خوبیاں',
    limitations: 'حدود',
    license: 'لائسنس:',
    selfHost: 'سیلف ہوسٹ:',
    website: 'ویب سائٹ',
    vs: (name: string) => `OpenLIT بمقابلہ ${name}`,
    howToChoose: 'انتخاب کیسے کریں',
    need: 'اگر آپ کو چاہیے',
    pick: 'تو چنیں',
    criteria: 'جانچ کے معیار',
    methodology: (date: string) =>
      `طریقہ کار: ہم نے ${date} تک ہر ٹول کی عوامی ڈاکیومنٹیشن، لائسنس اور ریپوزٹری کا موازنہ کیا۔ OpenLIT ہماری اپنی پروڈکٹ ہے۔ قیمتیں اکثر بدلتی ہیں، اس لیے ہم انہیں درج نہیں کرتے؛ ہر کمپنی کی اپنی سائٹ دیکھیں۔ کوئی غلطی نظر آئی؟ ہمیں لکھیں: contact@openlit.io۔`,
    faq: 'عام سوالات',
    related: 'متعلقہ گائیڈز',
    allComparisons: 'تمام موازنے',
  },
}
