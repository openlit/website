import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `توصيل ${s}`,
  signals: ['التتبعات', 'المقاييس', 'السجلات'],
  copies: 'النسخ المنشأة',
  reading: (s: string) => rtl(`نقرأ ${s} في مكانه، دون نسخ أي شيء.`),
  readingStatus: (s: string) => `تم توصيل ${s} وقراءته في مكانه. النسخ المنشأة: 0.`,
  play: 'لعب',
  playLabel: 'العب وصل الأنابيب، لعبة صفحة مصادر البيانات',
}

export default words
