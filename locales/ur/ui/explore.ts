import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: 'کھیلیں',
  playLabel: 'ایکسپلور کا کھیل، بھوتوں کا شکار، کھیلیں',
  next: 'اگلا کمرہ',
  nextRun: 'اگلا رن',
  kinds: { model: 'ماڈل کال', tool: 'ٹول کال', retrieval: 'بازیافت' },
  run: (agent: string) => rtl(`${agent} کا رن`),
  finds: [
    (share: string) => rtl(`پوری ہسٹری دوبارہ بھیجی گئی: ${share}`),
    (share: string) => rtl(`ایک سوال کے لیے 40 دستاویزات: ${share}`),
    (share: string) => rtl(`ایک ہی تلاش، 9 بار: ${share}`),
  ],
  step: (i: number, n: number, kind: string, cost: string) => `قدم ${i} از ${n}: ${kind}، ${cost}۔`,
}

export default words
