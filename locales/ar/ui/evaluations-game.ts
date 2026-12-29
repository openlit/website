import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'أنت الحكم من OpenLIT. السهم الأيمن يقبل الإجابة، والأيسر يرفضها، وEscape للخروج.',
  quality: 'الجودة',
  hint: 'انقر أحد الجانبين أو استخدم ← → للرفض أو القبول',
  hintTouch: 'اسحب أو المس: اليسار رفض، واليمين قبول',
  goal: 'اقبل الإجابات التي تحقق كل قاعدة على اللوحة، وارفض الباقي قبل انتهاء الوقت.',
  over: 'وصلت الجودة إلى الصفر!',
  brag: (score: string) =>
    `حكمت على إجابات الذكاء الاصطناعي في سباق مع الوقت ووفّرت ${score}. الروبوتات تستأنف الحكم.`,
  newRules: 'قواعد جديدة',
  late: 'تأخرت!',
  wasFine: 'تلك كانت سليمة!',
  polite: 'مهذبة',
  topic: 'في الموضوع',
  source: 'لها مصدر',
  cost: 'تكلفة قليلة',
  not: { polite: 'فظّة!', topic: 'خارج الموضوع!', source: 'بلا مصدر!', cost: 'مكلفة جدًا!' },
  tips: {
    polite: 'المبتسم يُقبل، والعابس يُرفض',
    topic: 'في الموضوع: الصورتان متطابقتان',
    source: 'المصدر هو البطاقة الزرقاء',
    cost: 'تكلفة قليلة: قطعة واحدة لا ثلاث',
  },
}

export default words
