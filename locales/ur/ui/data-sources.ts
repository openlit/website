import type en from '../../en/ui/data-sources'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `${s} جوڑیں`,
  signals: ['ٹریسز', 'میٹرکس', 'لاگز'],
  copies: 'بنائی گئی کاپیاں',
  reading: (s: string) => rtl(`${s} کو وہیں سے پڑھ رہے ہیں۔ کوئی کاپی نہیں۔`),
  readingStatus: (s: string) => `${s} جڑ گیا اور وہیں سے پڑھا جا رہا ہے۔ بنائی گئی کاپیاں: 0۔`,
  play: 'کھیلیں',
  playLabel: 'ڈیٹا سورسز کا کھیل، پائپ جوڑ، کھیلیں',
}

export default words
