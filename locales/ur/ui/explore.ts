import type en from '../../en/ui/explore'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: 'رن دوبارہ چلائیں',
  next: 'اگلا قدم',
  prev: 'پچھلا قدم',
  title: rtl('ٹریس · SUPPORT-AGENT کا رن'),
  total: 'رن کی لاگت',
  tok: (n: string) => rtl(`${n} ٹوکن`),
  replaying: (n: number, cost: string) => `رن دوبارہ چل رہا ہے: ${n} قدم، کل ${cost}۔`,
  step: (i: number, n: number, name: string, detail: string) =>
    `قدم ${i} از ${n}: ${name}، ${detail}۔`,
}

export default words
