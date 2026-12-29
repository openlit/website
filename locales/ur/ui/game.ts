import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'لہر',
  saved: 'بچت',
  record: 'نیا ریکارڈ!',
  best: 'آپ کا بہترین',
  paused: 'وقفہ',
  again: 'دوبارہ کھیلیں',
  resume: 'جاری رکھیں',
  exit: 'گیم چھوڑیں',
  games: {
    about: 'مچھلی کا شکار',
    alerts: 'اسپائک پر وار',
    bumper: 'بمپر کارز',
    'data-sources': 'پائپ جوڑ',
    datasets: 'پیکنگ گیم',
    evaluations: 'آپ جج ہیں',
    experiments: 'ماڈل ریس',
    gateway: 'بجٹ ڈیفنڈر',
    ghost: 'بھوتوں کا شکار',
    improvements: 'لیک گشت',
    pricing: 'پلان پن بال',
    river: 'دریا والی گیم',
    roi: 'ٹپنگ پوائنٹ',
    toolkit: 'ٹول ٹاس',
    topics: 'موضوع سلیش',
    wreck: 'ریکنگ بوٹ',
  },
  brag: {
    about: (score: string) =>
      `میں نے AI کے ضائع خرچ کا شکار کیا اور ${score} پکڑ لیے۔ اچانک آنے والا بل ہاتھ سے نکل گیا۔`,
    alerts: (score: string) =>
      `میں نے فنانس کو پتا چلنے سے پہلے AI خرچ کے ${score} کے اسپائک کچل دیے۔`,
    bumper: (score: string) =>
      `میں نے بمپر کار سے ${score} کے AI بل ٹکر مار کر اڑا دیے۔ ابھی تک انشورنس کا کوئی کلیم نہیں آیا۔`,
    'data-sources': (score: string) =>
      `میں نے بغیر لائسنس کے ڈیٹا پلمبر بن کر ${score} بچائے۔ فرش گیلا ہے، سنبھل کر۔`,
    datasets: (score: string) =>
      `میں نے اچھی مثالیں ڈبے میں پیک کر کے ${score} بچائے۔ سامان منتقل کرنے والے مجھ سے رابطہ کریں۔`,
    evaluations: (score: string) =>
      `میں نے گھڑی سے مقابلہ کرتے ہوئے AI کے جوابات پرکھے اور ${score} بچائے۔ روبوٹس نے اپیل کر دی ہے۔`,
    experiments: (score: string) =>
      `میں نے ریس کے بیچ AI ماڈل بدل کر ${score} بچائے۔ پِٹ کریو تنخواہ بڑھانے کا کہہ رہا ہے۔`,
    gateway: (score: string) => `میں نے بلاسٹر سے AI بل کے ${score} اڑا دیے۔ شروعات بل نے کی تھی۔`,
    ghost: (score: string) =>
      `میں نے AI بجٹ کے بھوت پکڑ کر ${score} بچائے۔ اب کسی بل سے ڈر نہیں لگتا۔`,
    improvements: (score: string) =>
      `میں نے بجٹ کی لیک پر ہتھوڑا چلا کر ${score} بچائے۔ پلمبر کو مت بتائیے گا۔`,
    pricing: (score: string) =>
      `میں نے پن بال کھیل کر ${score} بچائے اور اسے بجٹ پلاننگ کا نام دیا۔`,
    river: (score: string) =>
      `میں نے راکٹ والے اودبلاؤ کے ساتھ ${score} AI ٹوکن ناپے۔ زیادہ تر کام اودبلاؤ نے کیا۔`,
    roi: (score: string) =>
      `میں نے مہنگے AI ایجنٹس کو سی سا سے لات مار کر گرایا اور ${score} بچائے۔ HR بات کرنا چاہتا ہے۔`,
    toolkit: (score: string) =>
      `میں نے AI ایجنٹس پر اوزار پھینکے اور ${score} بچائے۔ انہوں نے شکریہ بھی کہا۔`,
    topics: (score: string) =>
      `میں نے AI کے سوال پھلوں کی طرح کاٹے اور ${score} بچائے۔ شکایت صرف اسپیم کو تھی۔`,
    wreck: (score: string) =>
      `میں نے خرچ کے کیڑوں پر لوہے کا گولا چلا کر ${score} بچائے۔ قصور انہی کا تھا۔`,
  },
  title: (score: string, game: string) => `${game} میں ${score}`,
  challenge: 'کیا آپ اسے توڑ سکتے ہیں؟',
  star: 'اسٹار دیں',
  starNow: 'اب اسٹار بھی!',
  share: {
    button: 'شیئر کریں',
    menu: 'اپنا اسکور شیئر کریں',
    copy: 'پیغام کاپی کریں',
    more: 'مزید ایپس',
    copied: 'کاپی ہو گیا',
    notCopied: 'کاپی نہیں ہو سکا',
    message: {
      x: (brag: string) => `${brag} میرا اسکور توڑ کر دکھائیں:`,
      linkedin: (brag: string) =>
        `ایک پیشہ ورانہ خوشخبری۔ ${brag}\n\nیہ براؤزر گیم تھی، مگر CV میں ضرور جائے گی۔ کیا آپ میرا اسکور توڑ سکتے ہیں؟`,
      reddit: (brag: string) => `${brag} کیا کوئی اس براؤزر گیم میں میرا اسکور توڑ سکتا ہے؟`,
      whatsapp: (brag: string) => `${brag} شرط لگا لیں، میرا اسکور نہیں ٹوٹے گا 😏`,
      telegram: (brag: string) => `🕹️ ${brag} اب آپ کی باری۔`,
    },
  },
}

export default words
