import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'
import { HOME_DEFINITION } from './home'

/** The 404 page under /ur. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: 'صفحہ نہیں ملا | OpenLIT',
  eyebrow: '404 · صفحہ نہیں ملا',
  title: { before: 'یہ صفحہ ', marked: 'موجود نہیں' },
  body: {
    before: 'ہمیں ',
    fallback: 'یہ صفحہ',
    after:
      ' نہیں ملا۔ ہو سکتا ہے اسے کہیں اور منتقل کر دیا گیا ہو یا اس کا نام بدل گیا ہو۔ سائٹ میں تلاش کریں، یا نیچے دیے گئے کسی صفحے سے آگے بڑھیں۔',
  },
  search: 'سائٹ میں تلاش کریں',
  home: 'ہوم پیج پر واپس',
  popular: 'مقبول صفحات',
  site: {
    home: { label: 'ہوم', description: 'OpenLIT کیا ہے اور کیسے کام کرتا ہے' },
    pricing: { label: 'قیمتیں', description: 'مفت سیلف ہوسٹڈ، انٹرپرائز اور Cloud' },
    compare: { label: 'موازنہ', description: 'OpenLIT بمقابلہ Langfuse، LangSmith اور دیگر' },
    blogs: { label: 'بلاگ', description: 'گائیڈز اور تفصیلی مضامین (انگریزی میں)' },
    videos: { label: 'ویڈیوز', description: 'ڈیموز، ٹاکس اور شارٹس (انگریزی میں)' },
  },
  productTitle: 'OpenLIT سے آپ کیا کر سکتے ہیں',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: 'ایجنٹ آبزرویبلٹی',
      description: 'ٹریسز، ہر LLM کال، ٹول، MCP کال اور ایجنٹ کے ہر قدم کی لاگت کے ساتھ',
    },
    evals: {
      label: 'جانچ',
      description: 'LLM بطور جج، پروگرام کے ذریعے، اور انسانی رائے سے جانچ',
    },
    guardrails: {
      label: 'گارڈ ریلز',
      description: 'پرامپٹ انجیکشن، حساس موضوعات اور موضوع کی پابندی کے چیک',
    },
    prompts: {
      label: 'Prompt Hub',
      description: 'ورژن والے پرامپٹس، ویری ایبلز کے ساتھ، رن ٹائم پر دستیاب',
    },
    vault: { label: 'Vault', description: 'LLM کی API کلیدوں اور سیکرٹس کے لیے انکرپٹڈ اسٹوریج' },
    gpu: {
      label: 'GPU مانیٹرنگ',
      description: 'NVIDIA، AMD اور Intel GPU میٹرکس، آپ کی AI کالز کے ساتھ',
    },
  },
  start: {
    title: 'دو لائنوں میں ٹریسنگ شروع کریں',
    body: 'OpenLIT کو Docker سے خود ہوسٹ کریں، پھر SDK سے اپنی ایپ جوڑیں۔',
    quickstart: 'فوری آغاز',
  },
}
