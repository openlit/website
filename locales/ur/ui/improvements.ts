import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: 'اگلی گھاس نکالیں',
  pullAll: 'سب نکالیں',
  findMore: 'اور ضیاع ڈھونڈیں',
  weeds: (n: Numbers) => [
    `پرامپٹ ${n.compact(8000)} ٹوکن کا`,
    'کیش نہیں',
    rtl('عام سوالوں پر gpt-5'),
    rtl(`${n.int(3)} ری ٹرائیز`),
    'لمبی چیٹ ہسٹری',
    'ایک ہی ایمبیڈ دو بار',
    'لمبے جوابات',
    'ٹیگز پر بڑا ماڈل',
  ],
  walking: (w: string) => rtl(`سب سے بڑی بچت کی طرف: ${w}۔`),
  pulled: (v: string) => rtl(`نکال دی۔ ${v}، جانچ جاری ہے...`),
  verified: (w: string, v: string) => rtl(`تصدیق ہو گئی: ${w}، ماہانہ بچت ${v}۔`),
  found: (v: string) => `ضیاع کی ${v} اور جگہیں مل گئیں۔`,
  full: 'کیاری بھر گئی۔ پہلے کچھ گھاس نکالیں۔',
  clean: 'کوئی ضیاع باقی نہیں۔ اور ڈھونڈیں؟',
  saved: 'بچت',
  next: 'اگلا',
  none: 'کوئی نہیں',
  checking: 'جانچ جاری',
  verifiedTag: 'تصدیق شدہ',
}

export default words
