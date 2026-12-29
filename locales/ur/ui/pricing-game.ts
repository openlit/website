import type en from '../../en/ui/pricing-game'

/** Same shape as locales/en/ui/pricing-game.ts. */
const words: typeof en = {
  name: 'OpenLIT پلان پن بال۔ بائیں اور دائیں تیر فلپر چلاتے ہیں، اسپیس دونوں، Escape باہر نکلتا ہے۔',
  balls: 'باقی گیندیں',
  hint: 'مارنے کے لیے ← اور → دبائیں، یا کسی ایک طرف کلک کریں',
  hintTouch: 'مارنے کے لیے بائیں یا دائیں طرف ٹیپ کریں',
  goal: 'ہر ٹکر ٹوکن درج کرتی ہے۔ پلان بھریں، پھر گیٹ سے اگلے پلان میں گیند ماریں۔',
  over: 'گیندیں ختم!',
  brag: (score: string) => `میں نے پن بال کھیل کر ${score} بچائے اور اسے بجٹ پلاننگ کا نام دیا۔`,
  open: 'گیٹ کھل گیا!',
  shoot: 'اگلے پلان پر جانے کے لیے گیٹ سے گیند گزاریں',
  top: 'سب سے اوپر کی منزل! جیک پاٹ کے لیے اسے بھریں',
  jackpot: 'جیک پاٹ!',
  again: 'گیند بچ گئی!',
}

export default words
