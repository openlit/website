import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'OpenLIT ماڈل ریس۔ دائیں بائیں تیر سے چھوٹا یا بڑا ماڈل بدلیں، نکلنے کے لیے Escape۔',
  hint: 'تینوں ماڈلز پر ماؤس لے جائیں یا ← → سے بدلیں',
  hintTouch: 'بدلنے کے لیے ماڈل پر ٹیپ کریں',
  goal: 'راستے کے مطابق ماڈل چنیں: آسان پر چھوٹا، چڑھائی پر بڑا۔ عین لکیر پر بدلیں تو رفتار بڑھے گی۔ بیس لائن سے آگے رہیں۔',
  over: 'بیس لائن آگے نکل گئی!',
  brag: (score: string) =>
    `میں نے ریس کے بیچ AI ماڈل بدل کر ${score} بچائے۔ پِٹ کریو تنخواہ بڑھانے کا کہہ رہا ہے۔`,
  lead: 'برتری',
  sizes: ['چھوٹا', 'درمیانہ', 'بڑا'],
  baseline: 'بیس لائن',
  perfect: 'بہترین!',
  tooSmall: 'بہت چھوٹا!',
  tooBig: 'بہت بڑا، بہت مہنگا!',
  pass: 'CI پاس!',
  fail: 'CI فیل!',
  grey: 'سرمئی راستہ: ڈھلان دیکھیں',
}

export default words
