import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'لعبة روبوت الهدم من OpenLIT. السهمان الأيمن والأيسر لتحريك الرافعة، وEscape للخروج.',
  armour: 'حشرات بخوذ! اضربها أسرع أو مرتين',
  flyers: 'حشرات طائرة! أرجح أعلى',
  hint: 'حرّك الفأرة أو استخدم ← → للتأرجح',
  hintTouch: 'اسحب للتأرجح',
  goal: 'أرجح الكرة، واسحق حشرات التكلفة قبل أن تأكل برجك.',
  over: 'أُكل البرج!',
  brag: (score: string) => `وفّرت ${score} بضرب حشرات التكلفة بكرة هدم. هي التي جنت على نفسها.`,
}

export default words
