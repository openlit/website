import type en from '../../en/ui/levels-scene'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['سیلف ہوسٹڈ', 'Free', 'Pro', 'Max', 'انٹرپرائز'],
  say: [
    'سیلف ہوسٹڈ: اپنے سرورز پر مفت۔',
    (zero: string) => rtl(`Free: شروعات ${zero} سے۔`),
    rtl('Pro: بڑھنے کی زیادہ گنجائش۔'),
    rtl('Max: سب سے زیادہ گنجائش۔'),
    rtl('انٹرپرائز: پوری کمپنی کے لیے!'),
  ],
  tracks: (n: string) => rtl(`ماہانہ ${n} ٹوکن`),
  play: 'کھیلیں',
  playLabel: 'پلان پن بال کھیلیں، قیمتوں کے صفحے کا کھیل',
}

export default words
