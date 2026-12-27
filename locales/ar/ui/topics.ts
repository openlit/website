import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `فتح ${t}`,
  topics: ['رد المبالغ', 'حالة الطلب', 'الإرجاع', 'تغليف الهدايا', 'تسجيل الدخول', 'الدفع'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    rtl(`${t} · ${share} · ${cost} للطلب · فشل ${fail}`),
  said: (line: string, hot: boolean) =>
    rtl(hot ? `${line}. الفشل هنا أعلى من المتوسط.` : `${line}.`),
  asks: [
    rtl('أين المبلغ المسترد؟'),
    rtl('أين طلبي؟'),
    rtl('هل يمكنني إرجاعه؟'),
    rtl('هل تغلفونه كهدية؟'),
  ],
  table: 'المواضيع',
  play: 'لعب',
  playLabel: 'العب قاطع المواضيع، لعبة صفحة المواضيع',
  hotTag: 'ساخن',
}

export default words
