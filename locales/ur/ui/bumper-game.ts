import type en from '../../en/ui/bumper-game'

/** Same shape as locales/en/ui/bumper-game.ts. */
const words: typeof en = {
  name: 'OpenLIT بمپر کارز۔ چلانے کے لیے دائیں بائیں تیر، تیز رفتاری کے لیے Space، نکلنے کے لیے Escape۔',
  lives: 'جانیں',
  hint: 'ماؤس یا ← → سے چلائیں۔ کلک یا Space سے رفتار بڑھائیں',
  hintTouch: 'چلانے کے لیے گھسیٹیں، رفتار کے لیے ٹیپ کریں',
  goal: 'بل اپنے ایجنٹ کا بجٹ کھاتے ہیں۔ انہیں گرائیں تو بجٹ پھر بھر جائے گا۔',
  over: 'کھیل ختم!',
  brag: (score: string) =>
    `میں نے بمپر کار سے ${score} کے AI بل ٹکر مار کر اڑا دیے۔ ابھی تک انشورنس کا کوئی کلیم نہیں آیا۔`,
  budget: 'باقی بجٹ',
  overBudget: 'بجٹ سے زیادہ!',
  big: 'بڑے بل بھاری ہیں۔ تیز رفتاری سے ٹکر ماریں!',
  late: 'سرخ والے جھپٹتے ہیں۔ سیدھے ان سے ٹکرائیں!',
}

export default words
