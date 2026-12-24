import type en from '../../en/ui/dashboards'
import { rtl } from 'lib/i18n/bidi'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['تمام ایجنٹس', 'support-agent', 'checkout'],
  change: 'چارٹ بدلیں',
  spend: (days: string) => rtl(`AI خرچ · ${days}`),
  byAgent: 'خرچ بلحاظ ایجنٹ',
  tokens: (days: string) => `ٹوکن · ${days}`,
  byModel: 'خرچ بلحاظ ماڈل',
  peak: (v: string) => rtl(`زیادہ سے زیادہ ${v}`),
  delta: (v: string) => rtl(`پچھلے ہفتے سے ${v}`),
  says: [
    (p: string) => `اس ہفتے خرچ ${p} کم ہوا۔`,
    (p: string) => `سپورٹ کا خرچ ${p} کم ہوا۔`,
    (p: string) => rtl(`checkout کا خرچ ${p} بڑھا۔ ہممم۔`),
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `اب ہر اسکرین پر ${f}: اس ہفتے ${spend}، یعنی ${p} ${up ? 'زیادہ' : 'کم'}۔`,
  modes: ['بارز', 'قطاروں', 'ٹیبل'],
  newChart: 'اعداد وہی، چارٹ نیا۔',
  changed: (mode: string) => `ہر ایجنٹ کا خرچ اب ${mode} کی شکل میں ہے۔`,
}

export default words
