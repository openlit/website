import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /ur/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: 'OpenLIT سے رابطہ',
  description:
    'رابطے کے لیے contact@openlit.io پر لکھیں: پروڈکٹ کے سوالات، سیکیورٹی رپورٹس اور پریس۔ ہیڈکوارٹر نئی دہلی، بھارت۔ سیلز کال کے بغیر خود ہوسٹ کریں۔',
  schemaDescription:
    'ای میل کریں: contact@openlit.io۔ OpenLIT کا ہیڈکوارٹر نئی دہلی، بھارت میں ہے۔',
  crumbs: { home: 'ہوم', page: 'رابطہ' },
  h1: 'رابطہ',
  intro: [
    'ہمیں ای میل کریں: ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '۔ OpenLIT کا ہیڈکوارٹر نئی دہلی، دہلی، بھارت میں ہے۔ کوئی عوامی فون نمبر درج نہیں۔ یہ ان باکس وہی لوگ پڑھتے ہیں جو OpenLIT بناتے ہیں۔',
  ],
  sections: [
    {
      title: 'ای میل میں کیا لکھیں',
      blocks: [
        {
          p: [
            'بتائیں کہ آپ ایجنٹس سے کیا کرنا چاہتے ہیں، کون سا SDK یا کوڈنگ ایجنٹ استعمال کرتے ہیں، اور کیا آپ خود ہوسٹ کر رہے ہیں۔ اگر کچھ خراب ہے تو OpenLIT کا ورژن، ڈیپلائمنٹ کا طریقہ (Docker Compose یا Helm)، اور ٹریس یا لاگ کا ایک چھوٹا حصہ شامل کریں جس سے خفیہ معلومات نکال دی گئی ہوں۔',
          ],
        },
      ],
    },
    {
      title: 'سیکیورٹی',
      blocks: [
        {
          p: [
            'کمزوریوں کی اطلاع عوامی ایشو کے بجائے ',
            {
              text: 'GitHub سیکیورٹی پالیسی',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            ' کے ذریعے دیں۔ براہِ کرم ای میل میں فعال API کلیدیں، Vault کے سیکرٹس یا کسٹمرز کے پرامپٹس نہ بھیجیں۔',
          ],
        },
      ],
    },
    {
      title: 'ای میل کے بغیر خود شروع کریں',
      blocks: [
        {
          p: [
            'ہم سے رابطہ کیے بغیر بھی شروع کر سکتے ہیں۔ سیلف ہوسٹڈ ایڈیشن Apache 2.0 کے تحت مفت ہے۔ لوکل سینڈ باکس کی ہدایات یہاں ہیں: ',
            { text: '/ur/sandbox', href: '/sandbox' },
            '۔ API کلیدیں آپ کے اپنے OpenLIT میں Settings → API Keys سے بنتی ہیں۔ قیمتیں ',
            { text: 'قیمتوں کے صفحے', href: '/pricing' },
            ' پر ہیں۔ CLI انسٹال کرنے کا طریقہ ',
            { text: 'CLI ڈاکیومنٹیشن', href: 'https://docs.openlit.io/latest/cli/installation' },
            ' میں ہے۔',
          ],
        },
      ],
    },
    {
      title: 'دوسرے چینلز',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            'کوڈ ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            ' پر ہے۔ کمیونٹی کی بات چیت ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            ' پر ہوتی ہے۔ کمپنی کی خبریں ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            ' پر آتی ہیں۔ ڈاکیومنٹیشن ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            ' سے شروع ہوتی ہے۔',
          ],
        },
      ],
    },
  ],
}
