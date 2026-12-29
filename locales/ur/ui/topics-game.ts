import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'OpenLIT موضوع سلیش۔ تیر والے بٹن بلیڈ چلاتے ہیں، نکلنے کے لیے Escape۔',
  left: 'مواقع باقی',
  hint: 'ماؤس سوالوں کے اوپر سے گزاریں یا تیر والے بٹن استعمال کریں',
  hintTouch: 'سوالوں پر انگلی پھیریں',
  goal: 'سوال گرنے سے پہلے کاٹیں۔ ایک ہی رنگ کے تین یا زیادہ لگاتار کاٹیں تو موضوع مل جاتا ہے۔',
  over: 'بہت سے نکل گئے!',
  brag: (score: string) =>
    `میں نے AI کے سوال پھلوں کی طرح کاٹے اور ${score} بچائے۔ شکایت صرف اسپیم کو تھی۔`,
  spam: 'اسپام',
  spamCut: 'اسپام! −2',
  tipSpam: 'سرخ والے اسپام ہیں، انہیں نہ کاٹیں',
  tipHot: 'گرم موضوع! اسے بار بار کاٹیں',
}

export default words
