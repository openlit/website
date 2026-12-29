import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'
import { rtl } from 'lib/i18n/bidi'

const n = numbers('ur')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: 'کھیلیں',
  playLabel: 'OpenLIT کی دریا والی گیم کھیلیں',
  lanes: { gateway: 'گیٹ وے', sdk: 'SDK', source: 'ڈیٹا' },
  pairs: [
    { before: 'gpt-4o', after: 'کیش سے جواب', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: 'سستا ماڈل', figure: '−75%' },
    { before: 'gpt-4o', after: 'قدر', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
    {
      before: `پرامپٹ ${n.compact(8000)} ٹوکن کا`,
      after: 'بہتری',
      figure: 'پرامپٹ 66% چھوٹا',
    },
  ],
  say: {
    bot: ['اف۔ ایک اور بل۔', rtl(`یہ gpt-4o کو ${n.int(9000)} بار کس نے بلایا؟`)],
    laptop: ['نہ ٹریسز، نہ کوئی سراغ۔', 'کیا یہ خرچ بنتا بھی ہے؟'],
    flag: [rtl('بجٹ قابو میں!'), rtl('واہ!')],
    otter: [rtl('ہم OpenLIT پر چلتے ہیں۔'), rtl('جواب وہی، خرچ کم!')],
  },
  talk: [
    (b: Bill) => rtl(`ہمارا AI بل ${n.usd(b.before, 2)}؟!`),
    (b: Bill) => rtl(`واہ! ہمارا: ${n.usd(b.after, 2)}`),
    () => 'اتنا خرچ کس ایجنٹ نے کیا؟',
    (b: Bill) => rtl(`${pct(b)}% بچت۔ ROI ${n.dec(b.before / b.after, 1)}x!`),
    () => 'پتا نہیں کون سی کالز کام کی ہیں۔',
    () => rtl('OpenLIT نے سستا ماڈل ڈھونڈ لیا!'),
    () => `پھر وہی ${n.compact(8000)} ٹوکن کا پرامپٹ۔`,
    () => rtl('جواب وہی۔ خرچ بہت کم!'),
  ],
}

export default words
