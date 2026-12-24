import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: rtl('مساعد OPENLIT'),
  hello: 'أجيب عن أي سؤال، وأنفّذ أيضًا.',
  approve: 'موافقة',
  approved: 'تمت الموافقة',
  asked: (q: string) => `سؤالك: ${q}`,
  waiting: 'لن يتغير شيء قبل موافقتك.',
  perAnswer: (c: string) => rtl(`الإجابة: ${c}`),
  days: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
  qs: (n: Numbers) => [
    {
      ask: 'ميزانية لوكيل الدعم',
      answer: rtl('نصف إنفاق هذا الأسبوع من support-agent.'),
      propose: rtl(`أضيف تنبيهًا عند ${n.per(n.usd(50), 'day')} لوكيل الدعم؟`),
      done: `التنبيه يعمل، وسأنبّهك عند ${n.usd(50)}.`,
      made: `تمت الموافقة. تنبيه ميزانية بقيمة ${n.usd(50)} يوميًا يراقب الآن support-agent.`,
    },
    {
      ask: 'لماذا قفز الإنفاق؟',
      answer: rtl('الثلاثاء: ضاعفت إعادة المحاولات توكنات gpt-4o.'),
      propose: 'أضيف مخطط إعادة المحاولات حسب النموذج؟',
      done: 'أُضيف المخطط إلى لوحتك.',
      made: 'تمت الموافقة. مخطط إعادة المحاولات حسب النموذج صار في لوحة الإنفاق.',
    },
    {
      ask: 'تجربة نموذج أرخص',
      answer: rtl('يمكن نقل ردود gpt-4o القصيرة إلى gpt-4o-mini.'),
      propose: `أحفظ ${n.int(200)} رد كمجموعة بيانات وأبدأ تجربة؟`,
      done: 'حُفظت مجموعة البيانات. التالي: الاختبار.',
      made: `تمت الموافقة. حُفظ ${n.int(200)} رد قصير كمجموعة بيانات.`,
    },
  ],
}

export default words
