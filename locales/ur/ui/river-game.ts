import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'OpenLIT کی دریا والی گیم۔ اوپر اٹھنے کے لیے Space، باہر نکلنے کے لیے Escape دبائیں۔',
  score: 'ٹوکن گنے گئے',
  best: (n: string) => `آپ کا بہترین ${n}`,
  rate: (n: number) => `گنتی ×${n}`,
  cheaper: 'اگلی کال سستی',
  hint: 'اوپر اٹھنے کو Space یا ٹیپ',
  goal: 'سکے پکڑیں: زیادہ ناپیں، کم خرچ کریں۔ سرخ کالز کے اوپر سے اڑیں۔',
  collected: (n: string) => `تکنیکیں: ${n}`,
  over: 'بجٹ سے باہر!',
  brag: (score: string) =>
    `میں نے راکٹ والے اودبلاؤ کے ساتھ ${score} AI ٹوکن ناپے۔ زیادہ تر کام اودبلاؤ نے کیا۔`,
  paused: 'وقفہ',
  again: 'دوبارہ کھیلیں',
  resume: 'جاری رکھیں',
  exit: 'گیم چھوڑیں',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', 'بڑا پرامپٹ'],
  measure: ['ٹریسز', 'جانچ', 'ٹوکن کی گنتی', 'فی کال لاگت'],
  optimize: ['کیش سے جواب', 'سستا ماڈل', 'چھوٹا پرامپٹ', 'اسمارٹ روٹنگ'],
}

export default words
