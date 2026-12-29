import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'OpenLIT بجٹ ڈیفنڈر۔ حرکت کے لیے تیر، فائر کے لیے Space، باہر نکلنے کے لیے Escape دبائیں۔',
  tokens: 'ٹوکن روٹ ہوئے',
  overspent: 'زائد خرچ',
  hint: 'حرکت کو تیر، فائر کو Space',
  hintTouch: 'حرکت کے لیے گھسیٹیں',
  goal: 'گرتی کالز کو نشانہ بنائیں اور لاگت گھٹائیں۔ جو پوری قیمت پر گرے وہ آپ کا بجٹ کھاتی ہے۔',
  over: 'بجٹ سے باہر!',
  brag: (score: string) => `میں نے بلاسٹر سے AI بل کے ${score} اڑا دیے۔ شروعات بل نے کی تھی۔`,
  huge: 'بہت بڑا پرامپٹ',
  down: (p: string) => `${p} بند ہے! متبادل پکڑیں۔`,
  up: (p: string) => `${p} دوبارہ چل پڑا۔`,
  hugeComes: 'بہت بڑا پرامپٹ آ رہا ہے!',
  free: 'مفت',
  blocked: 'روک دیا',
  powers: {
    cache: 'کیش',
    fallback: 'متبادل',
    routing: 'اسمارٹ روٹنگ',
    cap: 'بجٹ کی حد',
  },
  got: {
    cache: 'کیش: دہرائی کالز مفت',
    fallback: 'متبادل: کالز کا راستہ بدلا',
    routing: 'اسمارٹ روٹنگ: تین فائر',
    cap: 'بجٹ کی حد: اگلی 3 کالز روکے گی',
  },
}

export default words
