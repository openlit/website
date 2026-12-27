import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['نرم', 'متوازن', 'سخت'],
  next: 'اگلا جواب',
  score: 'مطابقت',
  passRate: 'پاس ریٹ',
  bar: 'پاس کی حد',
  pass: 'پاس',
  fail: 'فیل',
  play: 'کھیلیں',
  playLabel: 'آپ جج ہیں کھیلیں، Evaluations کی گیم',
  stamped: (s: string, ok: boolean, bar: string) =>
    `اسکور ${s}۔ ${bar} کی حد پر ${ok ? 'پاس' : 'فیل'}۔`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: پاس کی حد ${bar}۔ مطابقت v${v} کے طور پر محفوظ۔ حالیہ ${n} میں سے ${p} جواب پاس ہیں۔`,
}

export default words
