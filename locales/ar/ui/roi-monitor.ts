import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ar')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: 'التتبع', Spend: 'الإنفاق', ROI: 'العائد' },
  ch: 'قناة',
  channelList: 'قناة الشاشة',
  readsFrom: 'يقرأ من',
  request: 'الطلب',
  ask: rtl('«أين المبلغ المسترد؟»'),
  kinds: ['نموذج', 'مخزن', 'أداة', 'وكيل'],
  metas: [
    '',
    rtl(n.usd(0.0031, 4)),
    rtl('6 مستندات'),
    rtl(n.ms(120)),
    n.usd(0.0002, 4),
    rtl(n.usd(0.004, 4)),
  ],
  byProvider: 'الإنفاق حسب المزوّد · هذا الشهر',
  whereToSave: 'أين يمكن التوفير',
  perMonth: '/شهر',
  fixes: [
    [rtl('استخدام gpt-4o-mini بدل gpt-4o لفحوص نعم/لا'), n.per(n.usdSigned(-2140), 'mo')],
    [rtl('تخزين عمليات بحث kb.refunds مؤقتًا'), n.per(n.usdSigned(-1320), 'mo')],
    [`اختصار مطالبة نظام من ${n.compact(8000)} توكن`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: rtl('التكلفة قبل الذكاء الاصطناعي'), note: 'شهريًا، يدويًا' },
    { label: rtl('التكلفة معه'), note: rtl(`ذكاء اصطناعي ${n.usd(12_840)} + مراجعة`) },
    { label: 'العائد', note: rtl('التوفير ÷ إنفاق الذكاء الاصطناعي') },
  ],
  weeks: rtl('قبل الذكاء الاصطناعي ومعه · 12 أسبوعًا'),
  before: 'قبل',
  withAi: rtl('مع الذكاء الاصطناعي'),
  byAgent: rtl('العائد حسب الوكيل'),
  saved: rtl('توفير هذا الشهر:'),
  agents: rtl('3 وكلاء'),
}

export default words
