import type en from '../../en/ui/datasets'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'ٹریفک سے شامل کریں',
  save: 'ورژن محفوظ کریں',
  pin: 'تجربے کے لیے پن کریں',
  packing: 'اصل ٹریفک۔ پیک ہو رہی ہے۔',
  cracked: 'یہ ٹوٹی ہوئی ہے۔ کوڑے دان میں۔',
  added: (v: number, n: string) => rtl(`v${v} کے ڈرافٹ میں اب ${n} آئٹمز ہیں۔`),
  saved: (v: number, n: string) => rtl(`v${v} محفوظ، ${n} آئٹمز کے ساتھ۔`),
  savedStatus: (v: number, n: string, next: number) =>
    `ورژن v${v} محفوظ ہو گیا، ${n} آئٹمز کے ساتھ۔ اگلی تبدیلی v${next} بنے گی۔`,
  pinned: (v: number, n: string) => rtl(`v${v} · ${n} آئٹمز · پن شدہ`),
  pinnedStatus: (v: number, n: string) =>
    `ورژن v${v}، ${n} آئٹمز کے ساتھ، پن ہو گیا۔ اب تجربات ٹھیک اسی ورژن پر چلیں گے۔`,
  play: 'کھیلیں',
  playLabel: 'ڈیٹا سیٹس کا کھیل، پیکنگ، کھیلیں',
}

export default words
