import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'اضرب القفزة من OpenLIT. السهمان الأيمن والأيسر للتحرك، والمسافة للضرب، وEscape للخروج.',
  lives: 'أرواح',
  hint: 'انقر العمود حين يحمرّ، أو استخدم ← → والمسافة',
  hintTouch: 'المس العمود حين يحمرّ',
  goal: 'الأحمر يعني أن الإنفاق تجاوز خط التنبيه. اضربه قبل أن يصل إلى القمة.',
  over: 'نفدت الميزانية!',
  brag: (score: string) =>
    `ضربت قفزات في إنفاق الذكاء الاصطناعي بقيمة ${score} قبل أن ينتبه قسم المالية.`,
  missed: 'فات الأوان!',
  false: 'إنذار كاذب!',
  close: 'بعضها يقترب فقط. انتظر الأحمر',
  hats: 'أصحاب الخوذات يحتاجون ضربتين',
  rush: 'مكافأة! اضرب كل شيء',
  alert: 'تنبيه',
}

export default words
