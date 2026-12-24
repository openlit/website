import type en from '../../en/ui/toolkit'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['اسکل دیں', 'پرامپٹ دیں', 'اصول دیں', 'MCP سرور دیں'],
  names: ['اسکل', 'پرامپٹ', 'اصول', 'MCP'],
  spoken: ['اسکل', 'پرامپٹ', 'اصولوں کی فہرست', 'MCP سرورز کی فہرست'],
  same: [
    'ہر ایجنٹ کے لیے وہی اسکل۔',
    'ہر ایجنٹ کے لیے وہی پرامپٹ۔',
    'ہر ایجنٹ کے لیے وہی اصول۔',
    rtl('ہر ایجنٹ کے لیے وہی MCP سرورز۔'),
  ],
  publish: (v: number) => `v${v} شائع کریں`,
  board: (v: number) => rtl(`ٹول کٹ v${v} · پروڈکشن`),
  served: rtl('MCP کے ذریعے دستیاب'),
  handed: (what: string, v: number) =>
    `اب تینوں ایجنٹس MCP کے ذریعے یہ استعمال کر رہے ہیں: ${what}، v${v}۔`,
  published: (v: number) => rtl(`v${v} اب پروڈکشن ہے۔ سب ایجنٹس اپ ڈیٹ۔`),
  publishedStatus: (v: number) =>
    `ورژن v${v} پروڈکشن لیبل کے ساتھ شائع ہو گیا۔ اب تینوں ایجنٹس v${v} استعمال کر رہے ہیں۔`,
}

export default words
