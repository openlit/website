import { rtl } from 'lib/i18n/bidi'
import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'

const n = numbers('ar')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: 'لعب',
  playLabel: 'لعب لعبة النهر من OpenLIT',
  lanes: { gateway: 'البوابة', sdk: 'SDK', source: 'البيانات' },
  pairs: [
    { before: 'gpt-4o', after: 'إجابة مخزّنة', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: 'نموذج أرخص', figure: '\u200e−75%' },
    { before: 'gpt-4o', after: 'القيمة', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'العائد', figure: '4.1×' },
    { before: `مطالبة ${n.compact(8000)} توكن`, after: 'تحسين', figure: 'المطالبة \u200e−66%' },
  ],
  say: {
    bot: ['أف! فاتورة أخرى.', rtl(`${n.int(9000)} استدعاء لـ gpt-4o؟ من فعلها؟`)],
    laptop: ['لا تتبعات، ولا فكرة.', 'هل يستحق أي من هذا؟'],
    flag: [rtl('الميزانية صامدة!'), rtl('مرحى!')],
    otter: [rtl('نحن نعتمد على OpenLIT.'), rtl('الإجابات نفسها، بإنفاق أقل!')],
  },
  talk: [
    (b: Bill) => rtl(`فاتورتنا للذكاء الاصطناعي ${n.usd(b.before, 2)}؟!`),
    (b: Bill) => rtl(`مرحى! فاتورتنا: ${n.usd(b.after, 2)}`),
    () => 'أي وكيل أنفق كل هذا؟',
    (b: Bill) => rtl(`وفّرنا ${pct(b)}%، والعائد ${n.dec(b.before / b.after, 1)}×!`),
    () => 'لا نعرف أي الاستدعاءات يستحق.',
    () => rtl('وجد OpenLIT نموذجًا أرخص!'),
    () => `مطالبة من ${n.compact(8000)} توكن. مجددًا.`,
    () => rtl('الإجابات نفسها، بإنفاق أقل بكثير!'),
  ],
}

export default words
