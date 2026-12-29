import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'لعبة النهر من OpenLIT. مفتاح المسافة للدفع، وEscape للخروج.',
  score: 'توكنات مقيسة',
  best: (n: string) => `أفضل نتيجة لك ${n}`,
  rate: (n: number) => `العدّ ×${n}`,
  cheaper: 'الاستدعاء التالي أرخص',
  hint: 'المسافة أو النقر للدفع',
  goal: 'اجمع العملات لتقيس أكثر وتنفق أقل. حلّق فوق الاستدعاءات الحمراء.',
  collected: (n: string) => `التقنيات: ${n}`,
  over: 'تجاوزت الميزانية!',
  brag: (score: string) =>
    `قست أنا وثعلب ماء يطير بالصواريخ ${score} من توكنات الذكاء الاصطناعي. معظم العمل كان عليه.`,
  paused: 'توقف مؤقت',
  again: 'لعبة جديدة',
  resume: 'متابعة',
  exit: 'الخروج من اللعبة',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', 'مطالبة ضخمة'],
  measure: ['التتبعات', 'التقييمات', 'عدد التوكنات', 'تكلفة الاستدعاء'],
  optimize: ['إجابة مخزّنة', 'نموذج أرخص', 'مطالبة أقصر', 'توجيه ذكي'],
}

export default words
