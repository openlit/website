import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/town-scene'

/** Same shape as locales/en/ui/town-scene.ts. */
const words: typeof en = {
  say: [
    rtl('الطابق الأول: كل استدعاء أمامك.'),
    'الطابق الثاني: كم يكلّف كل منها.',
    'الطابق الثالث: كم يساوي.',
    rtl('اكتمل البناء! التالي: OpenLIT Cloud.'),
    rtl('أرض جديدة. لنبنِ من جديد!'),
  ],
  start: rtl('انقر للبناء!'),
  build: 'إنزال القطعة التالية',
  again: 'البدء من جديد',
}

export default words
