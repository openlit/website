import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'OpenLIT بھوتوں کا شکار۔ دائیں بائیں تیر سے لالٹین گھمائیں، Escape سے باہر نکلیں۔',
  big: 'بڑے بھوت دو میں بٹ جاتے ہیں!',
  shy: 'سبز بھوت بچ نکلتے ہیں۔ آنکھیں جھکیں تو پکڑیں',
  coins: 'سکے باقی',
  hint: 'روشنی ڈالنے کے لیے ماؤس ہلائیں یا ← → دبائیں',
  hintTouch: 'روشنی ڈالنے کے لیے گھسیٹیں',
  goal: 'بھوت پر روشنی رکھیں جب تک وہ پھٹ نہ جائے۔ انہیں سکے نہ لے جانے دیں۔',
  over: 'سب لٹ گیا!',
  brag: (score: string) =>
    `میں نے AI بجٹ کے بھوت پکڑ کر ${score} بچائے۔ اب کسی بل سے ڈر نہیں لگتا۔`,
}

export default words
