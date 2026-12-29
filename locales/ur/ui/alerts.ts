import type en from '../../en/ui/alerts'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'حد بڑھائیں',
  lower: 'حد گھٹائیں',
  spike: 'خرچ بڑھائیں',
  lineAt: (v: string) => `الرٹ کی حد اب ${v} فی گھنٹہ ہے۔`,
  fired: (name: string, x: string) =>
    `الرٹ #ai-cost پر بھیج دیا گیا: ${name} کا خرچ معمول سے ${x} گنا ہے۔`,
  card: (x: string) => rtl(`معمول سے ${x} گنا`),
  firing: 'الرٹ جاری',
  alertAt: (v: string) => `الرٹ ${v}`,
  otterFire: 'حد پار ہو گئی۔ ایک پیغام بھیج دیا۔',
  otterDone: 'خرچ معمول پر آ گیا۔',
  otterCalm: 'خرچ بڑھ رہا ہے۔',
  play: 'کھیلیں',
  playLabel: 'اسپائک پر وار کھیلیں، الرٹس والے صفحے کا گیم',
}

export default words
