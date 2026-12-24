import type en from '../../en/ui/topics'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `${v} درخواستیں ڈالیں`,
  open: (t: string) => `${t} کھولیں`,
  topics: ['ریفنڈ', 'آرڈر کی صورتحال', 'واپسی', 'گفٹ ریپ'],
  dropped: (v: string) => `چھانٹنے کے لیے ${v} درخواستیں ڈال دی گئیں۔`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    rtl(`${t} · ${share} · فی درخواست ${cost} · ${fail} ناکام`),
  said: (line: string, hot: boolean) =>
    rtl(hot ? `${line}۔ یہاں ناکامیاں اوسط سے زیادہ ہیں۔` : `${line}۔`),
  hotTag: 'توجہ طلب',
  sorter: 'سارٹر',
  requests: 'درخواستیں',
  avgFail: 'اوسط ناکامی',
}

export default words
