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
  play: 'لعب',
  playLabel: 'العب «أنت الحكم»، لعبة التقييمات',
  stamped: (s: string, ok: boolean, bar: string) =>
    `الدرجة ${s}. ${ok ? 'نجاح' : 'فشل'} عند حد ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: حد النجاح ${bar}. حُفظ باسم relevance v${v}. نجحت ${p} من آخر ${n} إجابات.`,
}

export default words
