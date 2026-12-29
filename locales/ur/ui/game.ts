import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'لہر',
  saved: 'بچت',
  record: 'نیا ریکارڈ!',
  best: 'آپ کا بہترین',
  paused: 'وقفہ',
  again: 'دوبارہ کھیلیں',
  resume: 'جاری رکھیں',
  exit: 'گیم چھوڑیں',
  share: {
    button: 'شیئر کریں',
    menu: 'اپنا اسکور شیئر کریں',
    copy: 'پیغام کاپی کریں',
    more: 'مزید ایپس',
    copied: 'کاپی ہو گیا',
    notCopied: 'کاپی نہیں ہو سکا',
    message: {
      x: (brag: string) => `${brag} میرا اسکور توڑ کر دکھائیں:`,
      linkedin: (brag: string) =>
        `ایک پیشہ ورانہ خوشخبری۔ ${brag}\n\nیہ براؤزر گیم تھی، مگر CV میں ضرور جائے گی۔ کیا آپ میرا اسکور توڑ سکتے ہیں؟`,
      reddit: (brag: string) => `${brag} کیا کوئی اس براؤزر گیم میں میرا اسکور توڑ سکتا ہے؟`,
      whatsapp: (brag: string) => `${brag} شرط لگا لیں، میرا اسکور نہیں ٹوٹے گا 😏`,
      telegram: (brag: string) => `🕹️ ${brag} اب آپ کی باری۔`,
    },
  },
}

export default words
