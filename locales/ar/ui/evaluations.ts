import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['متساهل', 'معتدل', 'صارم'],
  next: 'الإجابة التالية',
  score: 'الصلة',
  passRate: 'نسبة النجاح',
  bar: 'حد النجاح',
  pass: 'نجاح',
  fail: 'فشل',
  answers: [
    'يستغرق رد المبلغ من 5 إلى 7 أيام.',
    'أعد تعيينها من الإعدادات > الأمان.',
    'يفتح المتجر الساعة 9 صباحًا.',
    'أظن أنه قد يكون أزرق؟',
    'بالتأكيد! إليك قصيدة عن القطط.',
    'سيُشحن طلبك يوم الاثنين.',
    'جرّب إطفاءه ثم تشغيله.',
    'تشمل الخطة 3 مقاعد.',
    'ربما تجده في الوثائق.',
    rtl('نعم، يعمل مع Python 3.12.'),
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `الدرجة ${s}. ${ok ? 'نجاح' : 'فشل'} عند حد ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: حد النجاح ${bar}. حُفظ باسم relevance v${v}. نجحت ${p} من آخر ${n} إجابات.`,
  barSay: (name: string, bar: string) => `${name}: حد النجاح ${bar}`,
}

export default words
