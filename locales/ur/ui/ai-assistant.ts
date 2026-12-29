import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: 'کھیلیں',
  playLabel: 'ریکنگ بوٹ کھیلیں، اے آئی اسسٹنٹ کی گیم',
  approve: 'منظور کریں',
  approved: 'منظور',
  waiting: 'آپ کی منظوری تک کچھ نہیں بدلے گا۔',
  panels: {
    dashboard: 'ڈیش بورڈ',
    budget: 'بجٹ',
    evaluation: 'جانچ',
    alert: 'الرٹ',
    dataset: 'ڈیٹا سیٹ',
    experiment: 'تجربہ',
  },
  asks: (n: Numbers) => [
    {
      ask: 'خرچ اچانک کیوں بڑھا؟',
      answer: 'منگل کی ری ٹرائیز۔ چارٹ بناؤں؟',
      done: 'اب صاف نظر آ رہا ہے۔',
      made: 'منظور۔ ڈیش بورڈ اپنی جگہ لگ گیا۔',
    },
    {
      ask: 'سپورٹ کو بجٹ میں رکھیں',
      answer: rtl(`حد ${n.per(n.usd(50), 'day')} رکھ دوں؟`),
      done: 'اب کوئی حیرت نہیں۔',
      made: `منظور۔ روزانہ ${n.usd(50)} کا بجٹ لگ گیا۔`,
    },
    {
      ask: 'کون سا ایجنٹ زیادہ ناکام ہے؟',
      answer: 'چیک آؤٹ۔ الرٹ لگا دوں؟',
      done: 'مجھے سب سے پہلے پتا چلے گا۔',
      made: 'منظور۔ الرٹ اپنی جگہ لگ گیا۔',
    },
    {
      ask: 'کوئی سستا ماڈل آزمائیں',
      answer: 'پہلے تجربہ کر لیں؟',
      done: 'فیصلہ اعداد کریں گے۔',
      made: 'منظور۔ تجربہ اپنی جگہ لگ گیا۔',
    },
  ],
}

export default words
