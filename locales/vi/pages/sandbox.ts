import type { SANDBOX as En_SANDBOX } from '@/data/sandbox'

/** /vi/sandbox. Same shape as data/sandbox.ts. */
export const SANDBOX: typeof En_SANDBOX = {
  title: 'Sandbox OpenLIT trên máy bạn',
  description:
    'Chạy sandbox OpenLIT miễn phí bằng Docker Compose. Tự tạo API key trong giao diện trên máy bạn. Không cần thẻ tín dụng, không phải điền form bán hàng.',
  schemaName: 'Sandbox OpenLIT chạy trên máy',
  schemaDescription: 'Sandbox OpenLIT miễn phí chạy bằng Docker Compose, tự tạo API key.',
  crumbs: { home: 'Trang chủ', page: 'Sandbox' },
  h1: 'Sandbox trên máy bạn',
  intro: [
    'Sandbox OpenLIT chính là bản tự host chạy trên máy của bạn, miễn phí theo giấy phép Apache 2.0. Không cần thẻ tín dụng, không cần license key, không phải điền form bán hàng. OpenLIT Cloud chưa mở rộng rãi, nên đây là môi trường thử nghiệm bạn có thể chạy ngay hôm nay.',
  ],
  sections: [
    {
      title: 'Khởi động Docker Compose',
      blocks: [
        {
          p: [
            'Bạn cần Docker và Docker Compose. Clone repository công khai rồi khởi động toàn bộ stack từ thư mục gốc. Container OpenLIT phục vụ giao diện ở cổng 3000 và nhận lượt gọi AI từ SDK ở cổng 4317 (gRPC) và 4318 (HTTP). ClickHouse lưu trace, metric và log. Prompt và secret ở lại trên máy của bạn.',
          ],
        },
        {
          pre: `git clone https://github.com/openlit/openlit.git
cd openlit
docker compose up -d`,
        },
        {
          p: [
            'Trên Kubernetes, hãy thêm Helm repository https://openlit.github.io/helm/ rồi chạy ',
            { code: 'helm install openlit openlit/openlit' },
            '. Hướng dẫn đầy đủ có trong ',
            {
              text: 'tài liệu cài đặt',
              href: 'https://docs.openlit.io/latest/openlit/installation',
            },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Tự tạo API key',
      blocks: [
        {
          p: [
            'Khi Compose đã chạy ổn, mở http://localhost:3000. Vào Settings, chọn API Keys, rồi Create API Key. Đặt tên cho key và lưu lại giá trị. Gửi key dưới dạng ',
            { code: 'Authorization: Bearer' },
            ' trong các yêu cầu tới bản triển khai đó. Key của bản cộng đồng gọi được mọi endpoint chấp nhận API key. Các scope có thể yêu cầu là ingest, telemetry, prompts, vault, rule_engine, evaluation, chat, controller và db_config. Chương trình có thể đọc danh sách này từ ',
            { text: '/openapi.json', href: '/openapi.json', raw: true },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Cài CLI và gửi một trace',
      blocks: [
        {
          p: [
            'CLI chính thức là Homebrew formula trên tap openlit/openlit. File formula được đăng tại ',
            {
              text: 'github.com/openlit/homebrew-openlit',
              href: 'https://github.com/openlit/homebrew-openlit/blob/main/Formula/openlit.rb',
            },
            '. Cách cài cho Linux, Windows và Go có trong ',
            { text: 'tài liệu CLI', href: 'https://docs.openlit.io/latest/cli/installation' },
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
            'Agent viết bằng Python, TypeScript và Go có thể gọi ',
            { code: 'openlit.init()' },
            ' tới cùng cổng nhận này. Khi dùng thử xong, bản bạn chạy trên production cũng chính là bản Apache 2.0 này. OpenLIT Cloud chưa ra mắt; các gói và giá có trên ',
            { text: 'trang bảng giá', href: '/pricing' },
            '. Sandbox OSS vẫn miễn phí.',
          ],
        },
      ],
    },
  ],
}
