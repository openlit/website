import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /ur/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'OpenLIT لوکل سینڈ باکس',
  description:
    'مفت OpenLIT سینڈ باکس Docker Compose سے چلائیں اور اپنی API کلید لوکل UI میں خود بنائیں۔ نہ کریڈٹ کارڈ چاہیے، نہ کوئی سیلز فارم۔',
  schemaName: 'OpenLIT لوکل سینڈ باکس',
  schemaDescription: 'OpenLIT کا مفت Docker Compose سینڈ باکس، جس میں API کلیدیں آپ خود بناتے ہیں۔',
  crumbs: { home: 'ہوم', page: 'سینڈ باکس' },
  h1: 'لوکل سینڈ باکس',
  intro: [
    'OpenLIT سینڈ باکس وہی سیلف ہوسٹڈ اسٹیک ہے جو آپ کی اپنی مشین پر چلتا ہے۔ یہ Apache 2.0 کے تحت مفت ہے۔ نہ کریڈٹ کارڈ، نہ لائسنس کلید، نہ سیلز فارم۔ OpenLIT Cloud ابھی سب کے لیے دستیاب نہیں، اس لیے یہی وہ ٹیسٹ ماحول ہے جسے آپ آج شروع کر سکتے ہیں۔',
  ],
  sections: [
    {
      title: 'شروعات Docker Compose سے',
      blocks: [
        {
          p: [
            'آپ کو Docker اور Docker Compose چاہیے۔ عوامی ریپوزٹری کلون کریں اور اس کے روٹ فولڈر سے اسٹیک چلائیں۔ OpenLIT کا کنٹینر پورٹ 3000 پر UI دیتا ہے اور SDK سے AI کالز 4317 (gRPC) اور 4318 (HTTP) پر وصول کرتا ہے۔ ٹریسز، میٹرکس اور لاگز ClickHouse میں محفوظ ہوتے ہیں۔ پرامپٹس اور سیکرٹس آپ ہی کے کمپیوٹر پر رہتے ہیں۔',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'اگر Kubernetes استعمال کرتے ہیں تو Helm ریپوزٹری https://openlit.github.io/helm/ شامل کریں اور یہ کمانڈ چلائیں: ',
            { code: 'helm install openlit openlit/openlit' },
            '۔ مکمل گائیڈ ',
            {
              text: 'انسٹالیشن کی ڈاکیومنٹیشن',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            ' میں ہے۔',
          ],
        },
      ],
    },
    {
      title: 'اپنی API کلید خود بنائیں',
      blocks: [
        {
          p: [
            'جب Compose ٹھیک سے چل جائے تو http://localhost:3000 کھولیں۔ Settings، پھر API Keys، پھر Create API Key پر جائیں۔ کلید کو نام دیں اور اس کی ویلیو محفوظ کر لیں۔ اس ڈیپلائمنٹ کو درخواست بھیجتے وقت اسے ',
            { code: 'Authorization: Bearer' },
            ' کے طور پر بھیجیں۔ کمیونٹی ایڈیشن کی کلیدیں ان اینڈ پوائنٹس کو کال کر سکتی ہیں جو API کلید قبول کرتے ہیں۔ جو اسکوپ مانگے جا سکتے ہیں ان کے نام یہ ہیں: ingest، telemetry، prompts، vault، rule_engine، evaluation، chat، controller اور db_config۔ مشینیں یہ فہرست یہاں سے پڑھ سکتی ہیں: ',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            '۔',
          ],
        },
      ],
    },
    {
      title: 'CLI انسٹال کریں اور ایک ٹریس بھیجیں',
      blocks: [
        {
          p: [
            'سرکاری CLI ایک Homebrew فارمولا ہے جو openlit/openlit ٹیپ پر ملتا ہے۔ فارمولے کی فائل یہاں شائع ہے: ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '۔ Linux، Windows اور Go پر انسٹال کرنے کا طریقہ ',
            { text: 'CLI ڈاکیومنٹیشن', href: 'https://docs.openlit.io/latest/cli/installation' },
            ' میں ہے۔',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'Python، TypeScript اور Go کے ایجنٹس اسی ریسیور کے لیے ',
            { code: 'openlit.init()' },
            ' کال کر سکتے ہیں۔ آزمائش مکمل ہونے پر پروڈکشن میں بھی آپ یہی Apache 2.0 بلڈ چلاتے ہیں۔ OpenLIT Cloud ابھی لانچ نہیں ہوا؛ اس کے پلانز اور قیمتیں ',
            { text: 'قیمتوں کے صفحے', href: '/pricing' },
            ' پر موجود ہیں۔ OSS سینڈ باکس مفت رہے گا۔',
          ],
        },
      ],
    },
  ],
}
