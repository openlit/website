import type en from '../../en/ui/alerts'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'حد بڑھائیں',
  lower: 'حد گھٹائیں',
  spike: 'خرچ بڑھائیں',
  spikeSoon: 'خرچ میں اچانک اضافہ آنے والا ہے۔',
  lineAt: (v: string) => `الرٹ کی حد اب ${v} فی گھنٹہ ہے۔`,
  fired: (x: string) => `الرٹ #ai-cost پر بھیج دیا گیا: checkout کا خرچ معمول سے ${x} گنا ہے۔`,
  card: (x: string) => rtl(`checkout کا خرچ معمول سے ${x} گنا`),
  grouped: (v: string) => rtl(`${v} چیک حد سے اوپر، 1 پیغام`),
  resolved: 'مسئلہ حل: خرچ واپس حد سے نیچے ہے۔',
  firing: 'الرٹ جاری',
  ok: 'حل ہو گیا',
  now: 'ابھی',
  app: 'ایپ',
  spend: 'خرچ',
  line: 'حد',
  alertAt: (v: string) => `الرٹ ${v}`,
  otterFire: 'خرچ اچانک بڑھا۔ ایک پیغام بھیج دیا۔',
  otterCalm: 'خرچ واپس حد سے نیچے ہے۔',
}

export default words
