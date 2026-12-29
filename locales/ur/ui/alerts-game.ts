import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'OpenLIT اسپائک پر وار۔ دائیں بائیں تیر سے حرکت، Space سے وار، نکلنے کے لیے Escape۔',
  lives: 'جانیں',
  hint: 'ستون سرخ ہو تو کلک کریں، یا ← → اور Space استعمال کریں',
  hintTouch: 'ستون سرخ ہو تو ٹیپ کریں',
  goal: 'سرخ کا مطلب ہے خرچ الرٹ کی حد پار کر گیا۔ اوپر پہنچنے سے پہلے وار کریں۔',
  over: 'بجٹ ختم!',
  brag: (score: string) => `میں نے فنانس کو پتا چلنے سے پہلے AI خرچ کے ${score} کے اسپائک کچل دیے۔`,
  missed: 'دیر ہو گئی!',
  false: 'غلط الارم!',
  close: 'کچھ صرف قریب آتے ہیں۔ سرخ ہونے کا انتظار کریں',
  hats: 'ہیلمٹ والوں کو دو وار چاہییں',
  rush: 'بونس! سب پر وار کریں',
  alert: 'الرٹ',
}

export default words
