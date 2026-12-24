import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: 'ڈاکس',
  howItWorks: 'یہ کیسے کام کرتا ہے',
  atAGlance: 'ایک نظر میں',
  whatsInside: 'اس میں کیا ہے',
  questions: 'سوالات',
  worksWellWith: 'ان کے ساتھ خوب چلتا ہے',
  allFeatures: 'تمام فیچرز',
  waitlistBlock: 'OpenLIT Cloud کی ویٹ لسٹ میں شامل ہوں',
  showAnswer: 'جواب دیکھیں',
  hideAnswer: 'جواب چھپائیں',
  answer: 'جواب',
  measures: 'OpenLIT کیا ناپتا ہے',
  playScene: 'اس منظر سے کھیلیں',
  agentConfirm: (what: string) => `ایک AI ایجنٹ یہ کرنا چاہتا ہے: ${what}۔ اجازت دیں؟`,
}

export default words
