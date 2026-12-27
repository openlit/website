import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => rtl(`ٹھیک کریں: ${w}`),
  waste: (n: Numbers) => [
    `پرامپٹ ${n.compact(8000)} ٹوکن کا`,
    'کیش نہیں',
    rtl('عام سوالوں پر gpt-5'),
    rtl(`${n.int(3)} ری ٹرائیز`),
    'لمبی چیٹ ہسٹری',
    'ایک ہی ایمبیڈ دو بار',
  ],
  fixed: (w: string, v: string) => rtl(`ٹھیک ہو گیا: ${w}۔ ماہانہ بچت ${v}۔`),
  said: (w: string, v: string) => rtl(`${w}: بچت ${v}`),
  saved: 'بچت',
  play: 'کھیلیں',
  playLabel: 'لیک گشت کھیلیں، بہتری والے صفحے کا گیم',
}

export default words
