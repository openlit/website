import type en from '../../en/ui/topics'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `${t} کھولیں`,
  topics: ['ریفنڈ', 'آرڈر کی صورتحال', 'واپسی', 'گفٹ ریپ', 'لاگ اِن', 'ادائیگی'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    rtl(`${t} · ${share} · فی درخواست ${cost} · ${fail} ناکام`),
  said: (line: string, hot: boolean) =>
    rtl(hot ? `${line}۔ یہاں ناکامیاں اوسط سے زیادہ ہیں۔` : `${line}۔`),
  asks: [
    rtl('میرا ریفنڈ کہاں ہے؟'),
    rtl('میرا آرڈر کہاں ہے؟'),
    rtl('کیا میں یہ واپس کر سکتا ہوں؟'),
    rtl('کیا گفٹ ریپ ہو سکتا ہے؟'),
  ],
  table: 'موضوعات',
  play: 'کھیلیں',
  playLabel: 'موضوعات کا کھیل، موضوع سلیش، کھیلیں',
  hotTag: 'توجہ طلب',
}

export default words
