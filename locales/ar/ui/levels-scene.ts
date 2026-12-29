import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['استضافة ذاتية', 'Free', 'Pro', 'Max', 'المؤسسات'],
  say: [
    'استضافة ذاتية: مجانًا على خوادمي.',
    (zero: string) => rtl(`خطة Free: البداية من ${zero}.`),
    rtl('خطة Pro: مساحة أكبر للنمو.'),
    rtl('خطة Max: أوسع الحدود.'),
    rtl('المؤسسات: الشركة كلها!'),
  ],
  tracks: (n: string) => rtl(`${n} توكن شهريًا`),
  play: 'لعب',
  playLabel: 'العب كرة الخطط، لعبة صفحة الأسعار',
}

export default words
