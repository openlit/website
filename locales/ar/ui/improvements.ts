import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: 'اقتلاع العشبة التالية',
  pullAll: 'اقتلاع الكل',
  findMore: 'البحث عن هدر آخر',
  weeds: (n: Numbers) => [
    `مطالبة من ${n.compact(8000)} توكن`,
    'بلا تخزين مؤقت',
    rtl('gpt-5 للأسئلة الشائعة'),
    rtl(`${n.int(3)} محاولات معادة`),
    'سجل محادثة طويل',
    'تضمين مكرر',
    'ردود مطوّلة',
    'نموذج كبير للوسوم',
  ],
  walking: (w: string) => rtl(`إلى أكبر توفير: ${w}.`),
  pulled: (v: string) => rtl(`اقتُلعت. ${v}، جارٍ التحقق...`),
  verified: (w: string, v: string) => rtl(`تم التحقق: ${w}، توفير ${v} شهريًا.`),
  found: (v: string) => `عُثر على مواضع هدر جديدة: ${v}.`,
  full: 'امتلأ الحوض. لنقتلع بعض الأعشاب أولًا.',
  clean: 'لم يبقَ هدر. هل نبحث عن المزيد؟',
  saved: 'التوفير',
  next: 'التالي',
  none: 'لا شيء',
  checking: 'قيد التحقق',
  verifiedTag: 'تم التحقق',
}

export default words
