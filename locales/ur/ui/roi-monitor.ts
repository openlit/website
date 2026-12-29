import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'
import { rtl } from 'lib/i18n/bidi'

const n = numbers('ur')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: 'ٹریس', Spend: 'خرچ', ROI: 'ROI' },
  ch: 'چینل',
  channelList: 'مانیٹر کا چینل',
  readsFrom: 'ڈیٹا کہاں سے',
  request: 'درخواست',
  ask: rtl('”میرا ریفنڈ کہاں ہے؟“'),
  kinds: ['ماڈل', 'اسٹور', 'ٹول', 'ایجنٹ'],
  metas: [
    '',
    rtl(`812 ٹوکن · ${n.usd(0.0031, 4)}`),
    rtl(`6 ڈاکس · ${n.ms(42)}`),
    rtl(n.ms(120)),
    n.usd(0.0002, 4),
    rtl(`${n.compact(1100)} ٹوکن · ${n.usd(0.004, 4)}`),
  ],
  byProvider: 'خرچ بلحاظ پرووائیڈر · اس ماہ',
  whereToSave: 'بچت کہاں کریں',
  perMonth: '/ماہ',
  fixes: [
    [rtl('ہاں/نہیں کے چیک: gpt-4o کی جگہ gpt-4o-mini'), n.per(n.usdSigned(-2140), 'mo')],
    [rtl('kb.refunds کی تلاش کیش کریں'), n.per(n.usdSigned(-1320), 'mo')],
    [`سسٹم پرامپٹ کے ${n.compact(8000)} ٹوکن گھٹائیں`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: rtl('AI سے پہلے لاگت'), note: 'ماہانہ، ہاتھ سے' },
    { label: rtl('AI کے ساتھ لاگت'), note: rtl(`${n.usd(12_840)} AI + نظرثانی`) },
    { label: 'ROI', note: rtl('بچت ÷ AI خرچ') },
  ],
  weeks: rtl('AI سے پہلے اور AI کے ساتھ · 12 ہفتے'),
  before: 'پہلے',
  withAi: rtl('AI کے ساتھ'),
  byAgent: rtl('ROI بلحاظ ایجنٹ'),
  saved: rtl('اس ماہ کی بچت:'),
  agents: rtl('3 ایجنٹس'),
}

export default words
