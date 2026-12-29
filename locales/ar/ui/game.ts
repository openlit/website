import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'موجة',
  saved: 'تم توفيرها',
  record: 'رقم قياسي جديد!',
  best: 'أفضل نتيجة لك',
  paused: 'توقف مؤقت',
  again: 'لعبة جديدة',
  resume: 'متابعة',
  exit: 'الخروج من اللعبة',
  share: {
    button: 'مشاركة',
    menu: 'شارك نتيجتك',
    copy: 'نسخ الرسالة',
    more: 'تطبيقات أخرى',
    copied: 'تم النسخ',
    notCopied: 'تعذّر النسخ',
    message: {
      x: (brag: string) => `${brag} حاول أن تتخطى نتيجتي:`,
      linkedin: (brag: string) =>
        `خبر مهني يسعدني إعلانه. ${brag}\n\nكانت مجرد لعبة في المتصفح، لكنني سأضيفها إلى سيرتي الذاتية. هل تستطيع تخطي نتيجتي؟`,
      reddit: (brag: string) => `${brag} هل يستطيع أحد تخطي نتيجتي في لعبة المتصفح هذه؟`,
      whatsapp: (brag: string) => `${brag} أتحداك أن تتخطى نتيجتي 😏`,
      telegram: (brag: string) => `🕹️ ${brag} حان دورك.`,
    },
  },
}

export default words
