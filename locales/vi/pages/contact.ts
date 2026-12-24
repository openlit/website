import type { CONTACT as En_CONTACT } from '@/data/contact'

/** /vi/contact. Same shape as data/contact.ts. */
export const CONTACT: typeof En_CONTACT = {
  title: 'Liên hệ OpenLIT',
  description:
    'Liên hệ OpenLIT qua contact@openlit.io về sản phẩm, báo cáo bảo mật và báo chí. Trụ sở tại New Delhi, Ấn Độ. Tự host mà không cần gọi cho bộ phận bán hàng.',
  schemaDescription: 'Email contact@openlit.io. OpenLIT có trụ sở tại New Delhi, Ấn Độ.',
  crumbs: { home: 'Trang chủ', page: 'Liên hệ' },
  h1: 'Liên hệ',
  intro: [
    'Gửi email tới ',
    { text: 'contact@openlit.io', href: 'mailto:contact@openlit.io' },
    '. OpenLIT có trụ sở tại New Delhi, Delhi, Ấn Độ. Chúng tôi không công bố số điện thoại. Hộp thư này do chính những người xây dựng OpenLIT đọc.',
  ],
  sections: [
    {
      title: 'Nên viết những gì',
      blocks: [
        {
          p: [
            'Cho chúng tôi biết bạn muốn làm gì với agent, đang dùng SDK hay coding agent nào, và có tự host không. Nếu có gì bị lỗi, hãy gửi kèm phiên bản OpenLIT, cách triển khai (Docker Compose hoặc Helm) và một đoạn trace hoặc log ngắn đã xóa các secret.',
          ],
        },
      ],
    },
    {
      title: 'Bảo mật',
      blocks: [
        {
          p: [
            'Hãy báo lỗ hổng qua ',
            {
              text: 'chính sách bảo mật trên GitHub',
              href: 'https://github.com/openlit/openlit/blob/main/SECURITY.md',
            },
            ' thay vì mở issue công khai. Vui lòng không gửi API key đang dùng, secret trong Vault hay prompt của khách hàng qua email.',
          ],
        },
      ],
    },
    {
      title: 'Tự bắt đầu, không cần email',
      blocks: [
        {
          p: [
            'Bạn có thể bắt đầu mà không cần liên hệ với chúng tôi. Bản tự host miễn phí theo giấy phép Apache 2.0. Hướng dẫn chạy sandbox trên máy có tại ',
            { text: '/vi/sandbox', href: '/sandbox' },
            '. API key được tạo ngay trong giao diện OpenLIT của bạn, ở Settings → API Keys. Giá có trên ',
            { text: 'trang bảng giá', href: '/pricing' },
            '. Cách cài CLI có trong ',
            { text: 'tài liệu CLI', href: 'https://docs.openlit.io/latest/cli/installation' },
            '.',
          ],
        },
      ],
    },
    {
      title: 'Kênh khác',
      blocks: [
        {
          className: 'leading-relaxed',
          p: [
            'Code nằm trên ',
            { text: 'GitHub', href: 'https://github.com/openlit/openlit' },
            '. Cộng đồng trò chuyện trên ',
            { text: 'Discord', href: 'https://discord.com/invite/RbNPvG54' },
            '. Tin tức công ty có trên ',
            { text: 'LinkedIn', href: 'https://www.linkedin.com/company/openlit/' },
            '. Tài liệu bắt đầu tại ',
            { text: 'docs.openlit.io', href: 'https://docs.openlit.io/latest/overview' },
            '.',
          ],
        },
      ],
    },
  ],
}
