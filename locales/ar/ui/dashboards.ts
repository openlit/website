import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['كل الوكلاء', 'support-agent', 'checkout'],
  change: 'تغيير المخطط',
  spend: (days: string) => rtl(`إنفاق الذكاء الاصطناعي · ${days}`),
  byAgent: 'الإنفاق حسب الوكيل',
  tokens: (days: string) => `التوكنات · ${days}`,
  byModel: 'الإنفاق حسب النموذج',
  peak: (v: string) => rtl(`الذروة ${v}`),
  delta: (v: string) => rtl(`${v} عن الأسبوع الماضي`),
  says: [
    (p: string) => `انخفض الإنفاق ${p} هذا الأسبوع.`,
    (p: string) => `انخفض إنفاق الدعم ${p}.`,
    (p: string) => rtl(`ارتفع إنفاق checkout بنسبة ${p}. همم.`),
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `كل الشاشات تعرض الآن ${f}: ${spend} هذا الأسبوع، ${up ? 'بارتفاع' : 'بانخفاض'} ${p}.`,
  modes: ['أعمدة', 'صفوف', 'جدول'],
  newChart: 'الأرقام نفسها، بمخطط جديد.',
  changed: (mode: string) => `الإنفاق حسب الوكيل معروض الآن في شكل ${mode}.`,
}

export default words
