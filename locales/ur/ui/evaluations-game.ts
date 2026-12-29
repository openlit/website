import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'OpenLIT آپ جج ہیں۔ دایاں تیر جواب پاس کرتا ہے، بایاں فیل، نکلنے کے لیے Escape۔',
  quality: 'معیار',
  hint: 'کسی طرف کلک کریں یا ← → سے فیل یا پاس کریں',
  hintTouch: 'سوائپ یا ٹیپ کریں: بائیں فیل، دائیں پاس',
  goal: 'جو جواب بورڈ کے ہر اصول پر پورا اترے اسے پاس کریں، باقی کو وقت ختم ہونے سے پہلے فیل۔',
  over: 'معیار صفر ہو گیا!',
  brag: (score: string) =>
    `میں نے گھڑی سے مقابلہ کرتے ہوئے AI کے جوابات پرکھے اور ${score} بچائے۔ روبوٹس نے اپیل کر دی ہے۔`,
  newRules: 'نئے اصول',
  late: 'بہت دیر!',
  wasFine: 'وہ تو ٹھیک تھا!',
  polite: 'مہذب',
  topic: 'موضوع پر',
  source: 'حوالہ ہے',
  cost: 'کم لاگت',
  not: { polite: 'بدتمیز!', topic: 'موضوع سے ہٹ کر!', source: 'حوالہ نہیں!', cost: 'بہت مہنگا!' },
  tips: {
    polite: 'مسکراہٹ پاس، تیوری فیل',
    topic: 'موضوع پر: دونوں تصویریں ایک جیسی',
    source: 'حوالہ نیلا ٹیگ ہے',
    cost: 'کم لاگت: ایک سکہ، تین نہیں',
  },
}

export default words
