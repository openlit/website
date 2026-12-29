import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'OpenLIT پائپ جوڑ۔ تیر والے بٹن پائپ چننے، Space گھمانے، اور Escape نکلنے کے لیے۔',
  lives: 'جانیں',
  hint: 'پائپ گھمانے کے لیے کلک کریں، یا تیر اور Space استعمال کریں',
  hintTouch: 'پائپ گھمانے کے لیے اسے چھوئیں',
  goal: 'روشن اسٹور کو اس کی پٹی ختم ہونے سے پہلے OpenLIT سے جوڑیں۔ سگنلز سے گزریں تو زیادہ ملے گا۔',
  over: 'بہت زیادہ رساؤ!',
  brag: (score: string) =>
    `میں نے بغیر لائسنس کے ڈیٹا پلمبر بن کر ${score} بچائے۔ فرش گیلا ہے، سنبھل کر۔`,
  joined: 'جڑ گیا!',
  spilled: 'رساؤ!',
  two: 'اب دو اسٹور ایک ساتھ انتظار کر سکتے ہیں',
}

export default words
