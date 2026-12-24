import type en from '../../en/ui/datasets'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'ٹریفک سے شامل کریں',
  save: 'ورژن محفوظ کریں',
  pin: 'تجربے کے لیے پن کریں',
  draft: 'ڈرافٹ',
  pinnedLabel: 'پن شدہ',
  prod: 'پروڈکشن',
  shelf: 'محفوظ ورژن',
  packing: 'اصل ٹریفک۔ پیک ہو رہی ہے۔',
  adding: (v: number) => `پروڈکشن کے چار ٹریسز v${v} کے ڈرافٹ میں جا رہے ہیں۔`,
  added: (v: number, n: string) => rtl(`v${v} کے ڈرافٹ میں اب ${n} آئٹمز ہیں۔`),
  nothing: 'ابھی محفوظ کرنے کو کچھ نیا نہیں۔',
  saved: (v: number, n: string) => rtl(`v${v} محفوظ، ${n} آئٹمز کے ساتھ۔`),
  savedStatus: (v: number, n: string, next: number) =>
    `ورژن v${v} محفوظ ہو گیا، ${n} آئٹمز کے ساتھ۔ اگلی تبدیلی v${next} بنے گی۔`,
  pinned: (v: number, n: string) => rtl(`v${v} · ${n} آئٹمز · پن شدہ`),
  pinnedStatus: (v: number, n: string) =>
    `ورژن v${v}، ${n} آئٹمز کے ساتھ، پن ہو گیا۔ اب تجربات ٹھیک اسی ورژن پر چلیں گے۔`,
}

export default words
