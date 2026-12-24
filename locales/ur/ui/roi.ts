import type en from '../../en/ui/roi'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['سپورٹ ایجنٹ', 'ریفنڈ ایجنٹ', 'کاپی رائٹر', 'چیک آؤٹ'],
  cost: 'لاگت',
  value: 'قدر',
  roi: 'ROI',
  times: (r: string) => `${r}x`,
  on: (a: string, c: string, v: string) => rtl(`${a} · لاگت ${c} · قدر ${v}`),
  off: (a: string) => `${a} ترازو سے اتر گیا۔`,
  empty: 'ترازو پر کوئی ایجنٹ رکھیں۔',
  cheer: rtl('فائدے کا سودا!'),
  poor: 'کمائی سے زیادہ لاگت۔',
}

export default words
