import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['وكيل الدعم', 'وكيل الاسترداد', 'كاتب المحتوى', 'وكيل الدفع'],
  cost: 'التكلفة',
  value: 'القيمة',
  roi: 'العائد',
  times: (r: string) => `${r}×`,
  on: (a: string, c: string, v: string) => rtl(`${a} · التكلفة ${c} · القيمة ${v}`),
  off: (a: string) => `نزل ${a} عن الميزان.`,
  empty: 'ضع وكيلًا على الميزان.',
  cheer: rtl('يستحق!'),
  poor: 'يكلّف أكثر مما يحقق.',
}

export default words
