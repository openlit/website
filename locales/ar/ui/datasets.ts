import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'إضافة من الاستخدام',
  save: 'حفظ الإصدار',
  pin: 'تثبيت للتجربة',
  packing: 'استخدام حقيقي، قيد التعبئة.',
  cracked: 'مثال متشقق. إلى السلة.',
  added: (v: number, n: string) => rtl(`عدد العناصر في مسودة v${v} الآن: ${n}.`),
  saved: (v: number, n: string) => rtl(`حُفظ v${v}. عدد العناصر: ${n}.`),
  savedStatus: (v: number, n: string, next: number) =>
    `حُفظ v${v}. عدد العناصر: ${n}. التغيير التالي يصبح v${next}.`,
  pinned: (v: number, n: string) => rtl(`v${v} · العناصر: ${n} · مثبّت`),
  pinnedStatus: (v: number, n: string) =>
    `تم تثبيت v${v}، وعدد عناصره ${n}. تعمل التجارب الآن على هذا الإصدار تحديدًا.`,
  play: 'لعب',
  playLabel: 'العب التعبئة، لعبة صفحة مجموعات البيانات',
}

export default words
