import type en from '../../en/ui/dashboards'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: 'کھیلیں',
  playLabel: 'ڈیش بورڈز کا کھیل، بمپر کارز، کھیلیں',
  filters: ['تمام ایجنٹس', 'support-agent', 'checkout'],
  spend: (days: string) => rtl(`AI خرچ · ${days}`),
  tokens: (days: string) => `ٹوکن · ${days}`,
  byModel: 'خرچ بلحاظ ماڈل',
  says: [
    (p: string) => `اس ہفتے خرچ ${p} کم ہوا۔`,
    (p: string) => `سپورٹ کا خرچ ${p} کم ہوا۔`,
    (p: string) => rtl(`checkout کا خرچ ${p} بڑھا۔ ہممم۔`),
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `اب ہر چارٹ پر ${f}: اس ہفتے ${spend}، یعنی ${p} ${up ? 'زیادہ' : 'کم'}۔`,
}

export default words
