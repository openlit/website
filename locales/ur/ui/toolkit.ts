import type en from '../../en/ui/toolkit'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['اسکل دیں', 'پرامپٹ دیں', 'اصول دیں', 'MCP سرور دیں'],
  spoken: ['اسکل', 'پرامپٹ', 'اصولوں کی فہرست', 'MCP سرورز کی فہرست'],
  same: [
    'ہر ایجنٹ کے لیے وہی اسکل۔',
    'ہر ایجنٹ کے لیے وہی پرامپٹ۔',
    'ہر ایجنٹ کے لیے وہی اصول۔',
    rtl('ہر ایجنٹ کے لیے وہی MCP سرورز۔'),
  ],
  publish: (v: number) => `v${v} شائع کریں`,
  handed: (what: string, v: number) =>
    `اب سب ایجنٹس MCP کے ذریعے یہ استعمال کر رہے ہیں: ${what}، v${v}۔`,
  published: (v: number) => rtl(`v${v} اب پروڈکشن ہے۔ سب ایجنٹس اپ ڈیٹ۔`),
  publishedStatus: (v: number) =>
    `ورژن v${v} پروڈکشن لیبل کے ساتھ شائع ہو گیا۔ اب سب ایجنٹس v${v} استعمال کر رہے ہیں۔`,
  play: 'کھیلیں',
  playLabel: 'ٹول کٹ کا کھیل، ٹول ٹاس، کھیلیں',
}

export default words
