import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /ar/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: 'التواصل مع OpenLIT',
  description:
    'راسل OpenLIT على contact@openlit.io لأسئلة المنتج والبلاغات الأمنية والصحافة. المقر في نيودلهي، الهند. الاستضافة الذاتية لا تتطلب مكالمة مبيعات.',
  schemaDescription: 'المراسلة على contact@openlit.io. يقع مقر OpenLIT في نيودلهي، الهند.',
  crumbs: { home: 'الرئيسية', page: 'التواصل' },
  h1: 'التواصل',
  intro: [
    'راسلنا على ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '. يقع مقر OpenLIT في نيودلهي، دلهي، الهند. لا يوجد رقم هاتف معلن. ومن يقرأ هذا البريد هم أنفسهم من يبنون OpenLIT.',
  ],
  sections: [
    {
      title: 'ماذا تذكر في رسالتك',
      blocks: [
        {
          p: [
            'أخبرنا بما تريد إنجازه بالوكلاء، وبحزمة SDK أو وكيل البرمجة الذي تستخدمه، وهل تعتمد الاستضافة الذاتية. وإذا كان هناك عطل، فاذكر إصدار OpenLIT وطريقة النشر (Docker Compose أو Helm)، وأرفق مقتطفًا قصيرًا من التتبع أو السجل بعد حذف الأسرار منه.',
          ],
        },
      ],
    },
    {
      title: 'الأمان',
      blocks: [
        {
          p: [
            'للإبلاغ عن الثغرات، اتبع ',
            {
              text: 'سياسة الأمان على GitHub',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            ' بدلًا من فتح بلاغ علني. ويرجى عدم إرسال مفاتيح API فعّالة أو أسرار Vault أو مطالبات العملاء بالبريد الإلكتروني.',
          ],
        },
      ],
    },
    {
      title: 'ابدأ بنفسك دون مراسلة',
      blocks: [
        {
          p: [
            'يمكنك البدء دون التواصل معنا. نسخة الاستضافة الذاتية مجانية برخصة Apache 2.0. وتشغيل البيئة التجريبية المحلية مشروح في ',
            { text: 'صفحة البيئة التجريبية', href: '/sandbox' },
            '. تُنشأ مفاتيح API من واجهة OpenLIT لديك: Settings ثم API Keys. والأسعار في ',
            { text: 'صفحة الأسعار', href: '/pricing' },
            '. أما تثبيت CLI فتجد تعليماته في ',
            { text: 'وثائق CLI', href: 'https://docs.openlit.io/latest/cli/installation' },
            '.',
          ],
        },
      ],
    },
    {
      title: 'قنوات أخرى',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            'الشيفرة على ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            '. محادثات المجتمع على ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '. أخبار الشركة على ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            '. وتبدأ الوثائق من ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            '.',
          ],
        },
      ],
    },
  ],
}
