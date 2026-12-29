import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'سباق النماذج من OpenLIT. السهمان للتبديل إلى نموذج أصغر أو أكبر، وEscape للخروج.',
  hint: 'مرّر فوق النماذج الثلاثة أو استخدم ← → للتبديل',
  hintTouch: 'المس نموذجًا للتبديل إليه',
  goal: 'اختر النموذج المناسب للطريق: الصغير للسهل والكبير للمنحدر. بدّل عند الخط تمامًا لتسرع، وابقَ أمام خط الأساس.',
  over: 'أفلت خط الأساس!',
  brag: (score: string) =>
    `بدّلت نماذج الذكاء الاصطناعي في منتصف السباق ووفّرت ${score}. فريق الصيانة يطلب زيادة.`,
  lead: 'التقدّم',
  sizes: ['صغير', 'متوسط', 'كبير'],
  baseline: 'خط الأساس',
  perfect: 'ممتاز!',
  tooSmall: 'صغير جدًا!',
  tooBig: 'كبير ومكلف!',
  pass: 'نجح CI!',
  fail: 'فشل CI!',
  grey: 'الطريق الرمادي: انظر إلى الميل',
}

export default words
