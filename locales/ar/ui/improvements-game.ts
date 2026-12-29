import type en from '../../en/ui/improvements-game'

/** Same shape as locales/en/ui/improvements-game.ts. */
const words: typeof en = {
  name: 'دورية التسرّب من OpenLIT. الأسهم للحركة، والمسافة للطرق، وEscape للخروج.',
  fixed: 'تسرّبات أُصلحت',
  hint: 'حرّك الفأرة واضغط مطوّلًا للطرق، أو الأسهم والمسافة',
  hintTouch: 'اسحب إلى التسرّب واضغط مطوّلًا للطرق',
  goal: 'كل تسرّب هدر. أصلح الأغلى أولًا ليرتفع المضاعف. لا تدع الخزان يفرغ.',
  over: 'فرغ الخزان!',
  brag: (score: string) => `وفّرت ${score} بضرب تسرّبات الميزانية بالمطرقة. لا تخبروا السبّاك.`,
  tank: 'الميزانية المتبقية',
  next: 'أغلى تسرّب',
  undone: 'عاد التسرّب!',
  costliest: 'البطاقة البرتقالية هي أغلى تسرّب. ابدأ بها دائمًا لتصل إلى ×5',
  shaky: 'بعض الإصلاحات لا تثبت. اطرق اللوح المهتز مرة أخرى',
}

export default words
