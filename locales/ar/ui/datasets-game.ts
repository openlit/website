import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'لعبة التعبئة من OpenLIT. الأسهم للاختيار والتحريك، والمسافة للالتقاط والوضع، وEscape للخروج.',
  lives: 'المحاولات',
  hint: 'اسحب الأمثلة من السير إلى الصندوق',
  hintTouch: 'اسحب الأمثلة من السير إلى الصندوق',
  goal: 'املأ صفًا أو عمودًا لتعبئته. لا تدع مثالًا جيدًا يسقط في السلة.',
  over: 'انتهت المحاولات!',
  brag: (score: string) =>
    `وفّرت ${score} بتعبئة الأمثلة الجيدة في صندوق. يا شركات نقل الأثاث، اتصلوا بي.`,
  version: (v: string) => `حُفظ ${v}`,
  broken: 'الأمثلة المتشققة بيانات سيئة. اتركها للسلة',
  sly: 'الأمثلة السيئة تشبه الجيدة الآن. انتبه للشق',
  spoiled: 'بيانات سيئة!',
  lost: 'ضاع مثال جيد!',
}

export default words
