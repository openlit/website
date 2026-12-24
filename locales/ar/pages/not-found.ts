import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'
import { HOME_DEFINITION } from './home'

/** The 404 page under /ar. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: 'الصفحة غير موجودة | OpenLIT',
  eyebrow: 'خطأ 404 · الصفحة غير موجودة',
  title: { before: 'هذه الصفحة ', marked: 'غير موجودة' },
  body: {
    before: 'لم نعثر على ',
    fallback: 'تلك الصفحة',
    after: '. ربما نُقلت أو تغيّر اسمها. ابحث في الموقع، أو تابع من إحدى الصفحات أدناه.',
  },
  search: 'البحث في الموقع',
  home: 'العودة إلى الرئيسية',
  popular: 'صفحات شائعة',
  site: {
    home: { label: 'الرئيسية', description: 'ما هو OpenLIT وكيف يعمل' },
    pricing: { label: 'الأسعار', description: 'استضافة ذاتية مجانية، والمؤسسات، وCloud' },
    compare: { label: 'المقارنات', description: 'مقارنة OpenLIT مع Langfuse وLangSmith وغيرهما' },
    blogs: { label: 'المدونة', description: 'أدلة ومقالات متعمقة (بالإنجليزية)' },
    videos: { label: 'الفيديو', description: 'عروض ومحاضرات ومقاطع قصيرة (بالإنجليزية)' },
  },
  productTitle: 'ما يمكنك فعله مع OpenLIT',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: 'قابلية ملاحظة الوكلاء',
      description: 'تتبعات بتكلفة كل استدعاء LLM أو أداة أو MCP وكل خطوة للوكيل',
    },
    evals: {
      label: 'التقييمات',
      description: 'تقييمات بنموذج LLM محكِّم، وبرمجية، وبملاحظات البشر',
    },
    guardrails: {
      label: 'حواجز الحماية',
      description: 'فحص حقن المطالبات والمواضيع الحساسة وتقييد المواضيع',
    },
    prompts: {
      label: 'Prompt Hub',
      description: 'مطالبات بإصدارات ومتغيرات، تُجلب وقت التشغيل',
    },
    vault: { label: 'Vault', description: 'تخزين مشفّر لمفاتيح API الخاصة بنماذج LLM وللأسرار' },
    gpu: {
      label: 'مراقبة GPU',
      description: 'مقاييس وحدات NVIDIA وAMD وIntel إلى جانب استدعاءات الذكاء الاصطناعي',
    },
  },
  start: {
    title: 'ابدأ التتبع بسطرين',
    body: 'استضف OpenLIT بنفسك باستخدام Docker، ثم اربط تطبيقك عبر SDK.',
    quickstart: 'البدء السريع',
  },
}
