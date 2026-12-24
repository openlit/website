import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('ar')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: 'كل ما يلزم',
  phrases: ['لمعرفة تكلفة الذكاء الاصطناعي', 'لإثبات قيمته', 'لوقف ما لا يستحق', 'لتسعير كل تشغيل'],
  without: 'من دون OpenLIT',
  withoutBody:
    'تكلفة كل نموذج واضحة أمامك. أما ما حققه كل ذلك من قيمة فلا أحد يعرفه، ولهذا تُدار كل مراجعة للميزانية بالحدس.',
  withSide: 'مع OpenLIT',
  withBody:
    'تكلفة كل وكيل مقابل ما ينجزه: تذاكر أُغلقت، وساعات وُفّرت، وأخطاء كُشفت. عائد كل وكيل، بأرقام تقبلها المالية.',
  channel: '\u200e#ai-budget · هذا الأسبوع',
  unread: (n: number) => `غير مقروءة: ${n}`,
  withoutList: 'أسئلة من دون OpenLIT',
  withList: 'القيمة مع OpenLIT',
  alerts: [
    {
      tag: 'مالية',
      title: `«أنفقنا ${n.usdCompact(48_000)} الشهر الماضي. ماذا جنينا؟»`,
      sub: 'المالية، في \u200e#ai-budget',
    },
    {
      tag: 'P1',
      title: `إنفاق support-bot هو ${n.usdCompact(14_000)}، والقيمة مجهولة`,
      sub: 'اللوحات تعرض التوكنات، لا النتائج.',
    },
    {
      tag: 'CFO',
      title: '«هل نجدّد ميزانية الذكاء الاصطناعي؟»',
      sub: 'الإدارة، في \u200e#planning',
    },
    {
      tag: 'P2',
      title: '3 وكلاء بالتكلفة نفسها، ولا أحد يعرف أيّهم يُجدي',
      sub: 'الاستخدام مرصود، والعائد غير مرصود.',
    },
    {
      tag: 'مالية',
      title: '«خفّضوا إنفاق الذكاء الاصطناعي 30%. أي 30%؟»',
      sub: 'المالية، في \u200e#ai-budget',
    },
    {
      tag: 'تشغيل',
      title: '«هل يوفّر الوكيل وقت أحد؟»',
      sub: 'مسؤول الدعم، في \u200e#ai-budget',
    },
  ],
  saves: [
    {
      what: `حلّ ${n.int(3120)} تذكرة`,
      where: `support-bot · إنفاق ${n.usdCompact(4100)}`,
      amount: 'عائد 4.8×',
    },
    {
      what: 'وفّر 410 ساعات من عمل المحللين',
      where: `rag-search · إنفاق ${n.usdCompact(3600)}`,
      amount: 'عائد 3.1×',
    },
    {
      what: 'كشف 96 خطأً قبل الإصدار',
      where: `code-review · إنفاق ${n.usdCompact(5100)}`,
      amount: 'عائد 2.0×',
    },
    {
      what: 'نموذج أرخص بالإجابات نفسها',
      where: 'triage · اكتشفه OpenLIT',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: 'قيمة محققة:', money: true, base: 9840, step: 31, tail: 'اليوم' },
    { lead: 'عمليات تشغيل مسعّرة:', money: false, base: 48210, step: 23, tail: 'اليوم' },
    { lead: 'توفير ممكن:', money: true, base: 4310, step: 3, tail: 'شهريًا' },
  ],
}

export default words
