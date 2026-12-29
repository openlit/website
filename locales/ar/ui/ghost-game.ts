import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'صيد الأشباح من OpenLIT. السهمان يمينًا ويسارًا لتدوير الفانوس، وEscape للخروج.',
  big: 'الأشباح الكبيرة تنقسم إلى اثنين!',
  shy: 'الخضراء تتفادى الضوء. صِدها حين تنعس عيونها',
  coins: 'عملات متبقية',
  hint: 'حرّك الفأرة أو استخدم ← → لتوجيه الضوء',
  hintTouch: 'اسحب لتوجيه الضوء',
  goal: 'أبقِ الضوء على الشبح حتى ينفجر. لا تدع الأشباح تسرق عملاتك.',
  over: 'سُرقت كل العملات!',
  brag: (score: string) =>
    `اصطدت الأشباح التي تسكن ميزانية الذكاء الاصطناعي ووفّرت ${score}. لم تعد تخيفني أي فاتورة.`,
}

export default words
