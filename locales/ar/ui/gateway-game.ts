import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'لعبة حامي الميزانية من OpenLIT. الأسهم للحركة، والمسافة للإطلاق، وEscape للخروج.',
  tokens: 'توكن تم توجيهها',
  overspent: 'إنفاق زائد',
  hint: 'الأسهم للحركة، والمسافة للإطلاق',
  hintTouch: 'اسحب للحركة',
  goal: 'أصب الاستدعاءات الساقطة لتخفض تكلفتها. ما يهبط منها بسعره الكامل يأكل ميزانيتك.',
  over: 'تجاوزت الميزانية!',
  brag: (score: string) =>
    `أسقطت ${score} من فاتورة ذكاء اصطناعي بمدفع ليزر. الفاتورة هي التي بدأت.`,
  huge: 'مطالبة ضخمة',
  down: (p: string) => `تعطّل ${p}! التقط البديل.`,
  up: (p: string) => `عاد ${p} للعمل.`,
  hugeComes: 'مطالبة ضخمة قادمة!',
  free: 'مجاني',
  blocked: 'تم الصد',
  powers: {
    cache: 'إجابة مخزّنة',
    fallback: 'بديل',
    routing: 'توجيه ذكي',
    cap: 'سقف الميزانية',
  },
  got: {
    cache: 'إجابة مخزّنة: المكرر مجاني',
    fallback: 'البديل: تم تحويل الاستدعاءات',
    routing: 'توجيه ذكي: إطلاق ثلاثي',
    cap: 'سقف الميزانية: صد 3 استدعاءات',
  },
}

export default words
