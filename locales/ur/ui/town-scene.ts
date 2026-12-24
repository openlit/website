import type en from '../../en/ui/town-scene'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/town-scene.ts. */
const words: typeof en = {
  say: [
    rtl('پہلی منزل: ہر AI کال دیکھیں۔'),
    'دوسری منزل: ہر کال کی لاگت۔',
    'تیسری منزل: اس کی قدر۔',
    rtl('عمارت مکمل! اگلا: OpenLIT Cloud۔'),
    rtl('نیا پلاٹ۔ پھر سے بنائیں!'),
  ],
  start: rtl('بنانے کے لیے ٹیپ کریں!'),
  build: 'اگلا حصہ نیچے اتاریں',
  again: 'پھر سے شروع کریں',
}

export default words
