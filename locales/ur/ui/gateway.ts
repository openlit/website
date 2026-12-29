import type en from '../../en/ui/gateway'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: 'کال بھیجیں',
  again: 'دوبارہ پوچھیں',
  takeDown: (p: string) => `${p} بند کریں`,
  bringBack: (p: string) => `${p} بحال کریں`,
  isDown: (p: string) => rtl(`${p} بند ہے۔`),
  isUp: (p: string) => rtl(`${p} بحال ہو گیا۔`),
  spend: 'خرچ',
  saved: 'بچت',
  cache: 'کیش',
  cached: (v: string) => `کیش سے ${v}`,
  cacheHit: 'کیش سے ملا۔ جواب مفت۔',
  refused: 'بجٹ پورا ہو گیا۔ کال مسترد۔',
  reset: 'نیا مہینہ: بجٹ پھر سے شروع۔',
  allDown: 'سارے پرووائیڈر بند ہیں۔',
  fellBack: (from: string, to: string) => rtl(`${from} بند۔ اب ${to} جواب دے رہا ہے۔`),
  another: 'ایک اور کال...',
  play: 'کھیلیں',
  playLabel: 'بجٹ ڈیفنڈر گیم کھیلیں',
}

export default words
