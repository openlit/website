import type { GUIDES as En_GUIDES } from '@/data/guides'

/** /vi/guides and /vi/guides/<slug>. Same shape as data/guides.ts. */
export const GUIDES: typeof En_GUIDES = {
  meta: {
    title: 'Chọn công cụ observability cho LLM, agent (2026)',
    description:
      'Cẩm nang chọn nền tảng observability cho LLM và AI agent năm 2026, so sánh theo dõi chi phí, đánh giá, khả năng tự host, giấy phép và giá.',
    keywords: [
      'công cụ LLM observability tốt nhất',
      'nền tảng giám sát AI agent',
      'so sánh LLM observability',
      'LLM observability tự host',
      'công cụ giám sát LLM',
    ],
  },
  crumbs: { home: 'Trang chủ', guides: 'Hướng dẫn' },
  header: { eyebrow: 'Tài nguyên', title: 'Hướng dẫn', slugEyebrow: 'Hướng dẫn' },
  index: {
    h1: 'Cẩm nang chọn công cụ observability cho LLM và agent',
    sub: 'Các bài tổng hợp đặt nền tảng observability cho LLM và AI agent cạnh nhau, so sánh giấy phép, khả năng tự host, theo dõi chi phí và đánh giá.',
    pixel: 'Cẩm nang',
    allGuides: 'Tất cả hướng dẫn',
    tools: (n: number) => `So sánh ${n} công cụ`,
    updated: 'Cập nhật',
    categories: {
      label: 'Lọc theo loại',
      all: 'Tất cả',
      buyer: 'Cẩm nang chọn mua',
      howto: 'Hướng dẫn thực hành',
    },
    search: {
      label: 'Tìm trong các bài hướng dẫn',
      placeholder: 'Tìm hướng dẫn',
      empty: 'Không có bài nào khớp. Thử ít từ hơn hoặc từ khác.',
      clear: 'Xóa tìm kiếm',
    },
    howTo: 'Hướng dẫn thực hành (tiếng Anh)',
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'Cách theo dõi mức dùng và chi phí của Claude Code',
        note: ' (cả Codex, Cursor và OpenCode)',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'Cách giám sát Ollama',
        note: ' (token, độ trễ và số liệu GPU)',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Giám sát Open WebUI: lượng token, chi phí và telemetry',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: 'Bảo vệ ứng dụng LLM khỏi prompt injection',
        note: '',
      },
    ],
  },
  guide: {
    back: 'Về trang hướng dẫn',
    eyebrow: 'Cẩm nang chọn mua',
    updated: 'Cập nhật lần cuối',
    by: 'Đội ngũ OpenLIT',
    shortAnswer: 'Trả lời ngắn gọn',
    glance: 'Danh sách tóm tắt',
    table: 'Bảng so sánh',
    cols: { tool: 'Công cụ', license: 'Giấy phép', selfHost: 'Tự host', pricing: 'Cách tính giá' },
    bestFor: 'Phù hợp nhất cho:',
    strengths: 'Điểm mạnh',
    limitations: 'Hạn chế',
    license: 'Giấy phép:',
    selfHost: 'Tự host:',
    website: 'Trang web',
    vs: (name: string) => `OpenLIT và ${name}`,
    howToChoose: 'Cách chọn',
    need: 'Nếu bạn cần',
    pick: 'Hãy chọn',
    criteria: 'Tiêu chí đánh giá',
    methodology: (date: string) =>
      `Phương pháp: chúng tôi so sánh tài liệu công khai, giấy phép và repository của từng công cụ tính đến ${date}. OpenLIT là sản phẩm của chúng tôi. Giá thay đổi thường xuyên nên chúng tôi không liệt kê; hãy xem trang của từng nhà cung cấp. Thấy chỗ sai? Gửi email tới contact@openlit.io.`,
    faq: 'Câu hỏi thường gặp',
    related: 'Hướng dẫn liên quan',
    allComparisons: 'Tất cả so sánh',
  },
}
