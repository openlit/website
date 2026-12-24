import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: rtl('OPENLIT اسسٹنٹ'),
  hello: 'کچھ بھی پوچھیں۔ میں کام بھی کر دیتا ہوں۔',
  approve: 'منظور کریں',
  approved: 'منظور',
  asked: (q: string) => `آپ نے پوچھا: ${q}`,
  waiting: 'آپ کی منظوری تک کچھ نہیں بدلے گا۔',
  perAnswer: (c: string) => rtl(`${c} / جواب`),
  days: ['پیر', 'منگل', 'بدھ', 'جمعرات'],
  qs: (n: Numbers) => [
    {
      ask: 'سپورٹ کے لیے بجٹ مقرر کریں',
      answer: rtl('اس ہفتے کا آدھا خرچ support-agent کا ہے۔'),
      propose: rtl(`کیا support-agent پر ${n.per(n.usd(50), 'day')} کا بجٹ الرٹ لگا دوں؟`),
      done: `الرٹ آن ہے۔ ${n.usd(50)} پر بتا دوں گا۔`,
      made: `منظور۔ اب روزانہ ${n.usd(50)} کا بجٹ الرٹ support-agent پر نظر رکھے گا۔`,
    },
    {
      ask: 'خرچ اچانک کیوں بڑھا؟',
      answer: rtl('منگل کو gpt-4o کی ری ٹرائیز سے ٹوکن دگنے ہو گئے۔'),
      propose: 'خرچ کے ڈیش بورڈ میں ماڈل کے حساب سے ری ٹرائیز کا پینل لگا دوں؟',
      done: 'پینل آپ کے بورڈ پر لگ گیا۔',
      made: 'منظور۔ خرچ کے ڈیش بورڈ پر ماڈل کے حساب سے ری ٹرائیز کا پینل لگ گیا ہے۔',
    },
    {
      ask: 'کوئی سستا ماڈل آزمائیں',
      answer: rtl('مختصر جوابات gpt-4o کے بجائے gpt-4o-mini دے سکتا ہے۔'),
      propose: `کیا ${n.int(200)} جوابات کا ڈیٹا سیٹ بنا کر تجربہ چلا دوں؟`,
      done: 'ڈیٹا سیٹ محفوظ ہے۔ اب اسے آزمائیں۔',
      made: `منظور۔ ${n.int(200)} مختصر جوابات ڈیٹا سیٹ میں محفوظ ہو گئے ہیں۔`,
    },
  ],
}

export default words
