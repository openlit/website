import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `إسقاط ${v} طلب`,
  open: (t: string) => `فتح ${t}`,
  topics: ['رد المبالغ', 'حالة الطلب', 'الإرجاع', 'تغليف الهدايا'],
  dropped: (v: string) => `سقط ${v} طلب في الفرّازة.`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    rtl(`${t} · ${share} · ${cost} للطلب · فشل ${fail}`),
  said: (line: string, hot: boolean) =>
    rtl(hot ? `${line}. الفشل هنا أعلى من المتوسط.` : `${line}.`),
  hotTag: 'ساخن',
  sorter: 'الفرّازة',
  requests: 'الطلبات',
  avgFail: 'متوسط الفشل',
}

export default words
