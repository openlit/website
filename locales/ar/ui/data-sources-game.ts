import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'وصل الأنابيب من OpenLIT. الأسهم لاختيار أنبوب، والمسافة لتدويره، وEscape للخروج.',
  lives: 'المحاولات',
  hint: 'انقر أنبوبًا لتدويره، أو استخدم الأسهم والمسافة',
  hintTouch: 'المس أنبوبًا لتدويره',
  goal: 'أوصل المخزن المضيء إلى OpenLIT قبل أن ينفد شريطه. مرّ بالإشارات لتكسب أكثر.',
  over: 'تسرّب كثير!',
  brag: (score: string) => `وفّرت ${score} وأنا سبّاك بيانات بلا رخصة. انتبهوا، الأرض مبللة.`,
  joined: 'تم التوصيل!',
  spilled: 'تسرّب!',
  two: 'قد ينتظر مخزنان معًا الآن',
}

export default words
