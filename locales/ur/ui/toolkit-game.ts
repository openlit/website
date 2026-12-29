import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'OpenLIT ٹول ٹاس۔ اوپر نیچے شیلف چننے، Space پھینکنے، بایاں بدلنے، دایاں شائع کرنے، اور Escape نکلنے کے لیے۔',
  lives: 'جانیں',
  hint: 'ٹول پھینکنے کے لیے شیلف پر کلک کریں، یا ↑ ↓ اور Space',
  hintTouch: 'ٹول پھینکنے کے لیے شیلف کو چھوئیں',
  goal: 'ہر ایجنٹ کو میز تک پہنچنے سے پہلے اس کا ٹول دیں۔ بدلنے کے لیے ٹولز کو چھوئیں۔',
  over: 'ایجنٹس میز تک پہنچ گئے!',
  brag: (score: string) =>
    `میں نے AI ایجنٹس پر اوزار پھینکے اور ${score} بچائے۔ انہوں نے شکریہ بھی کہا۔`,
  hand: 'ہاتھ میں',
  swap: '⇅ بدلیں',
  publish: 'شائع کریں',
  published: (v: string) => `${v} سب کو مل گیا!`,
  ready: 'شائع کرنا تیار ہے: سب ایجنٹس کو ایک ساتھ ٹولز ملیں گے',
  four: 'چوتھا ٹول: MCP سرورز',
  two: 'بڑے ایجنٹس کو دو ٹولز چاہییں',
  fast: 'کچھ ایجنٹس جلدی میں ہیں',
  reached: 'دیر ہو گئی!',
}

export default words
