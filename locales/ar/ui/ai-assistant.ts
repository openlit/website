import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: 'لعب',
  playLabel: 'العب روبوت الهدم، لعبة مساعد الذكاء الاصطناعي',
  approve: 'موافقة',
  approved: 'تمت الموافقة',
  waiting: 'لن يتغير شيء قبل موافقتك.',
  panels: {
    dashboard: 'لوحة',
    budget: 'ميزانية',
    evaluation: 'تقييم',
    alert: 'تنبيه',
    dataset: 'بيانات',
    experiment: 'تجربة',
  },
  asks: (n: Numbers) => [
    {
      ask: 'لماذا قفز الإنفاق؟',
      answer: 'إعادة محاولات الثلاثاء. أرسمها؟',
      done: 'الآن أراها بوضوح.',
      made: 'تمت الموافقة. اللوحة في مكانها.',
    },
    {
      ask: 'أبقِ الدعم ضمن الميزانية',
      answer: rtl(`حد أقصى ${n.per(n.usd(50), 'day')}؟`),
      done: 'لا مفاجآت بعد اليوم.',
      made: `تمت الموافقة. ميزانية ${n.usd(50)} يوميًا في مكانها.`,
    },
    {
      ask: 'أي وكيل يفشل أكثر؟',
      answer: 'وكيل الدفع. أضيف تنبيهًا؟',
      done: 'سأعرف قبل الجميع.',
      made: 'تمت الموافقة. التنبيه في مكانه.',
    },
    {
      ask: 'جرّب نموذجًا أرخص',
      answer: 'نبدأ بتجربة؟',
      done: 'لندع الأرقام تقرر.',
      made: 'تمت الموافقة. التجربة في مكانها.',
    },
  ],
}

export default words
