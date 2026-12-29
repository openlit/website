import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /ar/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'بيئة OpenLIT التجريبية المحلية',
  description:
    'شغّل بيئة OpenLIT التجريبية المجانية باستخدام Docker Compose، وأنشئ مفتاح API بنفسك من الواجهة المحلية. دون بطاقة ائتمان ودون نموذج مبيعات.',
  schemaName: 'بيئة OpenLIT التجريبية المحلية',
  schemaDescription: 'بيئة تجريبية مجانية من OpenLIT عبر Docker Compose، بمفاتيح API تنشئها بنفسك.',
  crumbs: { home: 'الرئيسية', page: 'البيئة التجريبية' },
  h1: 'البيئة التجريبية المحلية',
  intro: [
    'البيئة التجريبية هي نسخة الاستضافة الذاتية من OpenLIT تعمل على جهازك، وهي مجانية برخصة Apache 2.0. لا بطاقة ائتمان، ولا مفتاح ترخيص، ولا نموذج مبيعات. لم يُتح OpenLIT Cloud للجميع بعد، فهذه هي بيئة الاختبار التي يمكنك تشغيلها اليوم.',
  ],
  sections: [
    {
      title: 'تشغيل Docker Compose',
      blocks: [
        {
          p: [
            'تحتاج إلى Docker وDocker Compose. انسخ المستودع العام وشغّل المنظومة من مجلده الجذر. تقدّم حاوية OpenLIT الواجهة على المنفذ 3000، وتستقبل استدعاءات الذكاء الاصطناعي من SDK على المنفذين 4317 (gRPC) و4318 (HTTP). يخزّن ClickHouse التتبعات والمقاييس والسجلات، وتبقى المطالبات والأسرار على جهازك.',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'على Kubernetes، أضف مستودع Helm على https://openlit.github.io/helm/ ثم شغّل ',
            { code: 'helm install openlit openlit/openlit' },
            '. تجد الدليل الكامل في ',
            {
              text: 'وثائق التثبيت',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            '.',
          ],
        },
      ],
    },
    {
      title: 'إنشاء مفتاح API بنفسك',
      blocks: [
        {
          p: [
            'بعد أن تعمل حاويات Compose بشكل سليم، افتح http://localhost:3000. انتقل إلى Settings ثم API Keys ثم Create API Key. سمِّ المفتاح واحفظ قيمته، وأرسله بصيغة ',
            { code: 'Authorization: Bearer' },
            ' مع الطلبات الموجهة إلى تلك النسخة. تستطيع مفاتيح نسخة المجتمع استدعاء نقاط النهاية التي تقبل مفتاح API. أسماء النطاقات التي يمكن طلبها هي ingest وtelemetry وprompts وvault وrule_engine وevaluation وchat وcontroller وdb_config. ويمكن للبرامج قراءة هذه القائمة من ',
            { text: '\u200e/openapi.json', href: '/openapi.json', raw: true },
            '.',
          ],
        },
      ],
    },
    {
      title: 'تثبيت CLI وإرسال تتبع',
      blocks: [
        {
          p: [
            'أداة CLI الرسمية هي صيغة Homebrew في مستودع openlit/openlit، وملف الصيغة منشور على ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '. أما تعليمات التثبيت على Linux وWindows وعبر Go فتجدها في ',
            { text: 'وثائق CLI', href: 'https://docs.openlit.io/latest/cli/installation' },
            '.',
          ],
        },
        {
          pre: `brew install openlit/openlit/openlit
openlit configure --endpoint http://127.0.0.1:4318`,
        },
        {
          className: 'leading-relaxed',
          p: [
            'يمكن للوكلاء المكتوبين بلغات Python وTypeScript وGo استدعاء ',
            { code: 'openlit.init()' },
            ' لإرسال البيانات إلى المستقبِل نفسه. وعند الانتهاء من التجربة، فالنسخة نفسها المرخّصة بـ Apache 2.0 هي ما تشغّله في الإنتاج. لم تُطلق OpenLIT Cloud بعد، وستجد خططها وأسعارها في ',
            { text: 'صفحة الأسعار', href: '/pricing' },
            '، وتبقى بيئة OSS التجريبية مجانية.',
          ],
        },
      ],
    },
  ],
}
