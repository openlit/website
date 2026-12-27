import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'رمي الأدوات من OpenLIT. أعلى وأسفل لاختيار الرف، والمسافة للرمي، واليسار للتبديل، واليمين للنشر، وEscape للخروج.',
  lives: 'المحاولات',
  hint: 'انقر رفًا لرمي أداتك، أو استخدم ↑ ↓ والمسافة',
  hintTouch: 'المس رفًا لرمي أداتك',
  goal: 'أعطِ كل وكيل الأداة التي يعرضها قبل أن يصل إلى الطاولة. المس الأدوات للتبديل.',
  over: 'وصل الوكلاء إلى الطاولة!',
  hand: 'في اليد',
  swap: '⇅ تبديل',
  publish: 'نشر',
  published: (v: string) => `وصل ${v} إلى الجميع!`,
  ready: 'النشر جاهز: يحصل كل الوكلاء على أدواتهم معًا',
  four: 'أداة رابعة: خوادم MCP',
  two: 'الوكلاء الكبار يحتاجون أداتين',
  fast: 'بعض الوكلاء مستعجلون',
  reached: 'فات الأوان!',
}

export default words
