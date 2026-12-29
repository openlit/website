import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'OpenLIT پیکنگ گیم۔ تیر والے بٹن چننے اور ہلانے، Space اٹھانے اور رکھنے، اور Escape نکلنے کے لیے۔',
  lives: 'جانیں',
  hint: 'مثالیں بیلٹ سے کریٹ میں گھسیٹیں',
  hintTouch: 'مثالیں بیلٹ سے کریٹ میں گھسیٹیں',
  goal: 'ایک قطار یا کالم بھریں تو وہ پیک ہو جائے گا۔ اچھی مثال کو کوڑے دان میں نہ گرنے دیں۔',
  over: 'جانیں ختم!',
  brag: (score: string) =>
    `میں نے اچھی مثالیں ڈبے میں پیک کر کے ${score} بچائے۔ سامان منتقل کرنے والے مجھ سے رابطہ کریں۔`,
  version: (v: string) => `${v} محفوظ`,
  broken: 'ٹوٹی ہوئی مثالیں خراب ڈیٹا ہیں۔ انہیں کوڑے دان کے لیے چھوڑ دیں',
  sly: 'خراب مثالیں اب اچھی جیسی لگتی ہیں۔ دراڑ پر نظر رکھیں',
  spoiled: 'خراب ڈیٹا!',
  lost: 'اچھی مثال ضائع!',
}

export default words
