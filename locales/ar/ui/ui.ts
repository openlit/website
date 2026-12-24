import type en from '../../en/ui/ui'

/** Same shape as locales/en/ui/ui.ts. */
const words: typeof en = {
  docs: 'الوثائق',
  howItWorks: 'كيف يعمل',
  atAGlance: 'لمحة سريعة',
  whatsInside: 'ماذا يتضمن',
  questions: 'أسئلة شائعة',
  worksWellWith: 'يتكامل مع',
  allFeatures: 'كل الميزات',
  waitlistBlock: 'الانضمام إلى قائمة انتظار OpenLIT Cloud',
  showAnswer: 'إظهار الإجابة',
  hideAnswer: 'إخفاء الإجابة',
  answer: 'الإجابة',
  measures: 'ما يقيسه OpenLIT',
  playScene: 'التفاعل مع المشهد',
  agentConfirm: (what: string) => `يريد وكيل ذكاء اصطناعي تنفيذ ما يلي: ${what}. هل تسمح بذلك؟`,
}

export default words
