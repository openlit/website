import type en from '../../en/ui/data-sources'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `${s} جوڑیں`,
  signals: ['ٹریسز', 'میٹرکس', 'لاگز'],
  copies: 'بنائی گئی کاپیاں',
  connected: 'جڑ گیا',
  zero: rtl('0 کاپی'),
  reading: (s: string) => rtl(`${s} کو وہیں سے پڑھ رہے ہیں۔ کوئی کاپی نہیں۔`),
  readingStatus: (s: string, n: number) =>
    `${s} جڑ گیا اور وہیں سے پڑھا جا رہا ہے۔ 4 میں سے ${n} اسٹور جڑے ہیں۔ بنائی گئی کاپیاں: 0۔`,
  closed: (s: string, n: number) =>
    `${s} الگ ہو گیا۔ 4 میں سے ${n} اسٹور جڑے ہیں۔ بنائی گئی کاپیاں: 0۔`,
  closedSay: (s: string) => rtl(`${s} کا والو بند۔`),
}

export default words
