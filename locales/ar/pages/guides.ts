import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /ar/guides and /ar/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'أدلة اختيار أدوات قابلية ملاحظة LLM والوكلاء (2026)',
    description:
      'أدلة لاختيار أفضل منصات قابلية ملاحظة LLM ووكلاء الذكاء الاصطناعي في 2026، مقارنةً في تتبع التكلفة والتقييمات والاستضافة الذاتية والرخصة والسعر.',
    keywords: [
      'أفضل أدوات مراقبة LLM',
      'منصات مراقبة وكلاء الذكاء الاصطناعي',
      'مقارنة أدوات مراقبة LLM',
      'مراقبة LLM باستضافة ذاتية',
    ],
  },
  crumbs: { home: 'الرئيسية', guides: 'الأدلة' },
  header: { eyebrow: 'الموارد', title: 'الأدلة', slugEyebrow: 'الأدلة' },
  index: {
    h1: 'أدلة اختيار أدوات قابلية ملاحظة LLM والوكلاء',
    sub: 'مقارنات جنبًا إلى جنب لمنصات قابلية ملاحظة LLM ووكلاء الذكاء الاصطناعي، من حيث الرخصة والاستضافة الذاتية وتتبع التكلفة والتقييمات.',
    pixel: 'أدلة الاختيار',
    allGuides: 'كل الأدلة',
    tools: (n: number) => `أدوات تمت مقارنتها: ${n}`,
    updated: 'حُدّث في',
    categories: {
      label: 'التصفية حسب النوع',
      all: 'كل الأدلة',
      buyer: 'أدلة الاختيار',
      howto: 'أدلة عملية',
    },
    search: {
      label: 'البحث في الأدلة',
      placeholder: 'ابحث في الأدلة',
      empty: 'لا توجد أدلة مطابقة. جرّب كلمات أقل أو مختلفة.',
      clear: 'مسح البحث',
    },
    howTo: 'أدلة عملية (بالإنجليزية)',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'كيف تراقب استخدام Claude Code وتكلفته',
        note: ' (وكذلك Codex وCursor وOpenCode)',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'كيف تراقب Ollama',
        note: ' (التوكنات وزمن الاستجابة ومقاييس GPU)',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'مراقبة Open WebUI: استخدام التوكنات والتكلفة وبيانات القياس',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: 'حماية تطبيقات LLM من حقن المطالبات',
        note: '',
      },
    ],
  },
  guide: {
    back: 'العودة إلى الأدلة',
    eyebrow: 'دليل اختيار',
    updated: 'آخر تحديث',
    by: 'إعداد فريق OpenLIT',
    shortAnswer: 'الإجابة المختصرة',
    glance: 'القائمة في لمحة',
    table: 'جدول المقارنة',
    cols: {
      tool: 'الأداة',
      license: 'الرخصة',
      selfHost: 'الاستضافة الذاتية',
      pricing: 'نموذج التسعير',
    },
    bestFor: 'الأنسب لـ:',
    strengths: 'نقاط القوة',
    limitations: 'القيود',
    license: 'الرخصة:',
    selfHost: 'الاستضافة الذاتية:',
    website: 'الموقع',
    vs: (name: string) => `مقارنة OpenLIT و${name}`,
    howToChoose: 'كيف تختار',
    need: 'إذا كنت تحتاج إلى',
    pick: 'اختر',
    criteria: 'معايير التقييم',
    methodology: (date: string) =>
      `المنهجية: قارنّا الوثائق العامة والرخص والمستودعات لكل أداة حتى تاريخ ${date}. منصة OpenLIT من تطويرنا. تتغير الأسعار كثيرًا، لذلك لا نذكرها؛ راجع موقع كل شركة. وجدت خطأً؟ راسلنا على contact@openlit.io.`,
    faq: 'أسئلة شائعة',
    related: 'أدلة ذات صلة',
    allComparisons: 'كل المقارنات',
  },
}
