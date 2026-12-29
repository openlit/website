import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'قاطع المواضيع من OpenLIT. الأسهم تحرك النصل، وEscape للخروج.',
  left: 'فرص متبقية',
  hint: 'مرّر الفأرة عبر الأسئلة أو استخدم الأسهم',
  hintTouch: 'مرّر إصبعك عبر الأسئلة',
  goal: 'اقطع الأسئلة قبل أن تسقط. ثلاثة أو أكثر من لون واحد على التوالي تعني موضوعًا جديدًا.',
  over: 'فاتك الكثير!',
  brag: (score: string) =>
    `قطّعت أسئلة الذكاء الاصطناعي كالفاكهة ووفّرت ${score}. لم يشتكِ إلا السبام.`,
  spam: 'مزعج',
  spamCut: 'رسالة مزعجة! −2',
  tipSpam: 'الحمراء رسائل مزعجة، لا تقطعها',
  tipHot: 'موضوع ساخن! اقطعه مرة بعد مرة',
}

export default words
