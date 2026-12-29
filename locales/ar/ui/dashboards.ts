import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: 'لعب',
  playLabel: 'العب سيارات التصادم، لعبة صفحة لوحات المعلومات',
  filters: ['كل الوكلاء', 'support-agent', 'checkout'],
  spend: (days: string) => rtl(`إنفاق الذكاء الاصطناعي · ${days}`),
  tokens: (days: string) => `التوكنات · ${days}`,
  byModel: 'الإنفاق حسب النموذج',
  says: [
    (p: string) => `انخفض الإنفاق ${p} هذا الأسبوع.`,
    (p: string) => `انخفض إنفاق الدعم ${p}.`,
    (p: string) => rtl(`ارتفع إنفاق checkout بنسبة ${p}. همم.`),
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `كل المخططات تعرض الآن ${f}: ${spend} هذا الأسبوع، ${up ? 'بارتفاع' : 'بانخفاض'} ${p}.`,
}

export default words
