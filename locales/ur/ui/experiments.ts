import type en from '../../en/ui/experiments'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'ریس',
  racing: 'ریس جاری...',
  dataset: (v: number) => `ڈیٹا سیٹ v${v}`,
  pinned: (v: number) => rtl(`ڈیٹا سیٹ v${v} · پن شدہ`),
  baseline: 'بیس لائن',
  ci: 'CI',
  pass: 'پاس',
  fail: 'فیل',
  wait: '...',
  finish: 'اختتام',
  off: 'اور ریس شروع ہو گئی۔',
  pin: (v: number) => `ڈیٹا سیٹ v${v} پن ہو گیا۔ چلانے کے لیے ریس دبائیں۔`,
  wins: (name: string, q: string, c: string) => rtl(`${name} جیت گیا: ${c} میں ${q}`),
  gate: (ok: boolean, b: string): string =>
    ok
      ? rtl(`CI پاس: جیتنے والا ${b} کی بیس لائن سے اوپر ہے۔`)
      : rtl(`CI فیل: جیتنے والا ${b} کی بیس لائن سے نیچے ہے۔`),
  first: (name: string) => rtl(`${name} پہلے پہنچا، مگر رفتار اسکور نہیں۔`),
}

export default words
