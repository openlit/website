import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => rtl(`إصلاح: ${w}`),
  waste: (n: Numbers) => [
    `مطالبة من ${n.compact(8000)} توكن`,
    'بلا تخزين مؤقت',
    rtl('gpt-5 للأسئلة الشائعة'),
    rtl(`${n.int(3)} محاولات معادة`),
    'سجل محادثة طويل',
    'تضمين مكرر',
  ],
  fixed: (w: string, v: string) => rtl(`تم الإصلاح: ${w}. توفير ${v} شهريًا.`),
  said: (w: string, v: string) => rtl(`${w}: توفير ${v}`),
  saved: 'التوفير',
  play: 'لعب',
  playLabel: 'العب دورية التسرّب، لعبة صفحة التحسينات',
}

export default words
