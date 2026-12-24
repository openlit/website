import type en from '../../en/ui/evaluations'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['نرم', 'متوازن', 'سخت'],
  next: 'اگلا جواب',
  score: 'مطابقت',
  passRate: 'پاس ریٹ',
  bar: 'پاس کی حد',
  pass: 'پاس',
  fail: 'فیل',
  answers: [
    'رقم 5 سے 7 دن میں واپس ملتی ہے۔',
    'اسے سیٹنگز میں سیکیورٹی سے ری سیٹ کریں۔',
    'اسٹور صبح 9 بجے کھلتا ہے۔',
    'میرے خیال میں شاید نیلا ہو؟',
    'ضرور۔ یہ رہی بلیوں پر ایک نظم۔',
    'آپ کا آرڈر پیر کو روانہ ہو گا۔',
    'اسے بند کر کے دوبارہ چلائیں۔',
    'پلان میں 3 سیٹیں شامل ہیں۔',
    'شاید ڈاکس میں ہو، دیکھ لیں۔',
    rtl('جی ہاں، یہ Python 3.12 کے ساتھ چلتا ہے۔'),
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `اسکور ${s}۔ ${bar} کی حد پر ${ok ? 'پاس' : 'فیل'}۔`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: پاس کی حد ${bar}۔ مطابقت v${v} کے طور پر محفوظ۔ حالیہ ${n} میں سے ${p} جواب پاس ہیں۔`,
  barSay: (name: string, bar: string) => `${name}: پاس کی حد ${bar}`,
}

export default words
