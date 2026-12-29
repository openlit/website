import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'موجة',
  saved: 'تم توفيرها',
  record: 'رقم قياسي جديد!',
  best: 'أفضل نتيجة لك',
  paused: 'توقف مؤقت',
  again: 'لعبة جديدة',
  resume: 'متابعة',
  exit: 'الخروج من اللعبة',
  games: {
    about: 'رحلة صيد',
    alerts: 'اضرب القفزة',
    bumper: 'سيارات التصادم',
    'data-sources': 'وصل الأنابيب',
    datasets: 'لعبة التعبئة',
    evaluations: 'أنت الحكم',
    experiments: 'سباق النماذج',
    gateway: 'حامي الميزانية',
    ghost: 'صيد الأشباح',
    improvements: 'دورية التسرّب',
    pricing: 'كرة الخطط',
    river: 'لعبة النهر',
    roi: 'نقطة التوازن',
    toolkit: 'رمي الأدوات',
    topics: 'قاطع المواضيع',
    wreck: 'روبوت الهدم',
  },
  brag: {
    about: (score: string) =>
      `ذهبت لصيد إنفاق الذكاء الاصطناعي المهدور واصطدت ${score}. أما الفاتورة المفاجئة فهربت.`,
    alerts: (score: string) =>
      `ضربت قفزات في إنفاق الذكاء الاصطناعي بقيمة ${score} قبل أن ينتبه قسم المالية.`,
    bumper: (score: string) =>
      `صدمت فواتير ذكاء اصطناعي بقيمة ${score} وأخرجتها من الحلبة. لم تتصل شركة التأمين بعد.`,
    'data-sources': (score: string) =>
      `وفّرت ${score} وأنا سبّاك بيانات بلا رخصة. انتبهوا، الأرض مبللة.`,
    datasets: (score: string) =>
      `وفّرت ${score} بتعبئة الأمثلة الجيدة في صندوق. يا شركات نقل الأثاث، اتصلوا بي.`,
    evaluations: (score: string) =>
      `حكمت على إجابات الذكاء الاصطناعي في سباق مع الوقت ووفّرت ${score}. الروبوتات تستأنف الحكم.`,
    experiments: (score: string) =>
      `بدّلت نماذج الذكاء الاصطناعي في منتصف السباق ووفّرت ${score}. فريق الصيانة يطلب زيادة.`,
    gateway: (score: string) =>
      `أسقطت ${score} من فاتورة ذكاء اصطناعي بمدفع ليزر. الفاتورة هي التي بدأت.`,
    ghost: (score: string) =>
      `اصطدت الأشباح التي تسكن ميزانية الذكاء الاصطناعي ووفّرت ${score}. لم تعد تخيفني أي فاتورة.`,
    improvements: (score: string) =>
      `وفّرت ${score} بضرب تسرّبات الميزانية بالمطرقة. لا تخبروا السبّاك.`,
    pricing: (score: string) => `وفّرت ${score} في لعبة البينبول وسمّيت ذلك تخطيطًا للميزانية.`,
    river: (score: string) =>
      `قست أنا وثعلب ماء يطير بالصواريخ ${score} من توكنات الذكاء الاصطناعي. معظم العمل كان عليه.`,
    roi: (score: string) =>
      `ركلت وكلاء ذكاء اصطناعي يكلّفون أكثر مما يستحقون عن الأرجوحة ووفّرت ${score}. الموارد البشرية تريد التحدث معي.`,
    toolkit: (score: string) =>
      `رميت الأدوات على وكلاء الذكاء الاصطناعي ووفّرت ${score}. وشكروني أيضًا.`,
    topics: (score: string) =>
      `قطّعت أسئلة الذكاء الاصطناعي كالفاكهة ووفّرت ${score}. لم يشتكِ إلا السبام.`,
    wreck: (score: string) => `وفّرت ${score} بضرب حشرات التكلفة بكرة هدم. هي التي جنت على نفسها.`,
  },
  title: (score: string, game: string) => `${score} في ${game}`,
  challenge: 'هل تستطيع تخطيها؟',
  star: 'أضف نجمة',
  starNow: 'والآن نجمة!',
  share: {
    button: 'مشاركة',
    menu: 'شارك نتيجتك',
    copy: 'نسخ الرسالة',
    more: 'تطبيقات أخرى',
    copied: 'تم النسخ',
    notCopied: 'تعذّر النسخ',
    message: {
      x: (brag: string) => `${brag} حاول أن تتخطى نتيجتي:`,
      linkedin: (brag: string) =>
        `خبر مهني يسعدني إعلانه. ${brag}\n\nكانت مجرد لعبة في المتصفح، لكنني سأضيفها إلى سيرتي الذاتية. هل تستطيع تخطي نتيجتي؟`,
      reddit: (brag: string) => `${brag} هل يستطيع أحد تخطي نتيجتي في لعبة المتصفح هذه؟`,
      whatsapp: (brag: string) => `${brag} أتحداك أن تتخطى نتيجتي 😏`,
      telegram: (brag: string) => `🕹️ ${brag} حان دورك.`,
    },
  },
}

export default words
