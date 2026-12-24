import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ur')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: 'سب کچھ ایک جگہ:',
  phrases: [
    'دیکھیں AI پر کتنا خرچ ہے',
    'ثابت کریں AI کی قدر',
    'بے فائدہ خرچ ختم کریں',
    'جانیں ہر رن کی لاگت',
  ],
  without: 'OpenLIT کے بغیر',
  withoutBody:
    'ہر ماڈل کی لاگت تو آپ پہلے ہی دیکھ سکتے ہیں۔ جو کوئی نہیں بتا سکتا وہ یہ ہے کہ اس خرچ سے ملا کیا، اس لیے بجٹ کا ہر جائزہ اندازوں پر چلتا ہے۔',
  withSide: 'OpenLIT کے ساتھ',
  withBody:
    'ہر ایجنٹ کی لاگت اس کے کام کے سامنے: بند ہوئے ٹکٹ، بچے ہوئے گھنٹے، پکڑے گئے بگ۔ ہر ایجنٹ کا ROI، ایسے اعداد میں جو فنانس مان لے۔',
  channel: '#ai-budget · اس ہفتے',
  unread: (n: number) => `${n} نئے پیغام`,
  withoutList: 'OpenLIT کے بغیر اٹھنے والے سوال',
  withList: 'OpenLIT کے ساتھ ملنے والی قدر',
  alerts: [
    {
      tag: 'فنانس',
      title: `”پچھلے ماہ کے ${n.usdCompact(48_000)} سے ہمیں کیا ملا؟“`,
      sub: 'فنانس، #ai-budget میں',
    },
    {
      tag: 'P1',
      title: `خرچ ${n.usdCompact(14_000)}، قدر نامعلوم: support-bot`,
      sub: 'ڈیش بورڈ ٹوکن دکھاتے ہیں، نتائج نہیں۔',
    },
    { tag: 'CFO', title: '”کیا AI بجٹ جاری رکھیں؟“', sub: 'لیڈرشپ، #planning میں' },
    {
      tag: 'P2',
      title: '3 ایجنٹ، ایک جیسی لاگت، پتا نہیں فائدہ کس کا ہے',
      sub: 'استعمال کا ریکارڈ ہے، فائدے کا نہیں۔',
    },
    { tag: 'فنانس', title: '”AI خرچ 30% کم کریں۔ کون سا 30%؟“', sub: 'فنانس، #ai-budget میں' },
    {
      tag: 'OPS',
      title: '”کیا یہ ایجنٹ کسی کا وقت بچا رہا ہے؟“',
      sub: 'سپورٹ لیڈ، #ai-budget میں',
    },
  ],
  saves: [
    {
      what: `${n.int(3120)} ٹکٹ حل کیے`,
      where: `support-bot · خرچ ${n.usdCompact(4100)}`,
      amount: '4.8× ROI',
    },
    {
      what: 'تجزیہ کاروں کے 410 گھنٹے بچائے',
      where: `rag-search · خرچ ${n.usdCompact(3600)}`,
      amount: '3.1× ROI',
    },
    {
      what: 'ریلیز سے پہلے 96 بگ پکڑے',
      where: `code-review · خرچ ${n.usdCompact(5100)}`,
      amount: '2.0× ROI',
    },
    {
      what: 'سستا ماڈل، وہی جواب',
      where: 'triage · OpenLIT نے ڈھونڈا',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: 'آج', money: true, base: 9840, step: 31, tail: 'کی قدر ملی' },
    { lead: 'آج', money: false, base: 48210, step: 23, tail: 'رنز کی لاگت نکالی' },
    { lead: 'ہر ماہ', money: true, base: 4310, step: 3, tail: 'کی بچت ممکن' },
  ],
}

export default words
