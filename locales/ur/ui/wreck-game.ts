import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'OpenLIT ریکنگ بوٹ۔ کرین چلانے کے لیے دائیں بائیں تیر، باہر نکلنے کے لیے Escape دبائیں۔',
  armour: 'ہیلمٹ والے! تیز ماریں یا دو بار',
  flyers: 'اڑنے والے! اونچا جھلائیں',
  hint: 'ماؤس ہلائیں یا ← → سے گولا جھلائیں',
  hintTouch: 'جھلانے کے لیے گھسیٹیں',
  goal: 'گولا جھلائیں۔ لاگت کے کیڑوں کو اپنا اسٹیک کھانے سے پہلے اڑا دیں۔',
  over: 'اسٹیک کھا گئے!',
  brag: (score: string) =>
    `میں نے خرچ کے کیڑوں پر لوہے کا گولا چلا کر ${score} بچائے۔ قصور انہی کا تھا۔`,
}

export default words
