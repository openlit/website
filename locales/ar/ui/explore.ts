import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: 'إعادة التشغيل',
  next: 'الخطوة التالية',
  prev: 'الخطوة السابقة',
  title: rtl('تتبع · تشغيل SUPPORT-AGENT'),
  total: 'التكلفة',
  tok: (n: string) => rtl(`${n} توكن`),
  replaying: (n: number, cost: string) =>
    `إعادة عرض التشغيل: عدد الخطوات ${n}، والتكلفة ${cost} إجمالًا.`,
  step: (i: number, n: number, name: string, detail: string) =>
    `الخطوة ${i} من ${n}: ${name}، ${detail}.`,
}

export default words
