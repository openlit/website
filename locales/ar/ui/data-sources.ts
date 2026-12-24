import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `توصيل ${s}`,
  signals: ['التتبعات', 'المقاييس', 'السجلات'],
  copies: 'النسخ المنشأة',
  connected: 'متصل',
  zero: rtl('لا نسخ'),
  reading: (s: string) => rtl(`نقرأ ${s} في مكانه، دون نسخ أي شيء.`),
  readingStatus: (s: string, n: number) =>
    `تم توصيل ${s} وقراءته في مكانه. المخازن المتصلة: ${n} من 4. النسخ المنشأة: 0.`,
  closed: (s: string, n: number) => `تم فصل ${s}. المخازن المتصلة: ${n} من 4. النسخ المنشأة: 0.`,
  closedSay: (s: string) => rtl(`أُغلق صمام ${s}.`),
}

export default words
