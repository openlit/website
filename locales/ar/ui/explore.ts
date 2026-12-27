import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: 'لعب',
  playLabel: 'العب صيد الأشباح، لعبة صفحة الاستكشاف',
  next: 'الغرفة التالية',
  nextRun: 'التشغيل التالي',
  kinds: { model: 'استدعاء نموذج', tool: 'استدعاء أداة', retrieval: 'استرجاع' },
  run: (agent: string) => rtl(`تشغيل ${agent}`),
  finds: [
    (share: string) => rtl(`السجل كاملًا أُرسل مجددًا: ${share}`),
    (share: string) => rtl(`40 مستندًا لسؤال واحد: ${share}`),
    (share: string) => rtl(`البحث نفسه 9 مرات: ${share}`),
  ],
  step: (i: number, n: number, kind: string, cost: string) =>
    `الخطوة ${i} من ${n}: ${kind}، ${cost}.`,
}

export default words
