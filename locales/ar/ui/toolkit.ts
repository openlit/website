import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/toolkit'

/** Same shape as locales/en/ui/toolkit.ts. */
const words: typeof en = {
  give: ['توزيع المهارة', 'توزيع المطالبة', 'توزيع القواعد', 'توزيع خادم MCP'],
  spoken: ['المهارة', 'المطالبة', 'القواعد', 'قائمة خوادم MCP'],
  same: [
    'المهارة نفسها لكل وكيل.',
    'المطالبة نفسها لكل وكيل.',
    'القواعد نفسها لكل وكيل.',
    rtl('خوادم MCP نفسها لكل وكيل.'),
  ],
  publish: (v: number) => `نشر v${v}`,
  handed: (what: string, v: number) => `${what}، الإصدار v${v}، عبر MCP إلى كل الوكلاء.`,
  published: (v: number) => rtl(`الإصدار v${v} في الإنتاج. حُدّث كل الوكلاء.`),
  publishedStatus: (v: number) => `نُشر v${v} بوسم production. يستخدم كل الوكلاء الآن v${v}.`,
  play: 'لعب',
  playLabel: 'العب رمي الأدوات، لعبة صفحة صندوق الأدوات',
}

export default words
