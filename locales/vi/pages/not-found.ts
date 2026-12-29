import type { NOT_FOUND as En_NOT_FOUND } from '@/data/not-found'
import { HOME_DEFINITION } from './home'

/** The 404 page under /vi. Same shape as data/not-found.ts. */
export const NOT_FOUND: typeof En_NOT_FOUND = {
  metaTitle: 'Không tìm thấy trang | OpenLIT',
  eyebrow: '404 · Không tìm thấy trang',
  title: { before: 'Trang này ', marked: 'không tồn tại' },
  body: {
    before: 'Chúng tôi không tìm thấy ',
    fallback: 'trang đó',
    after:
      '. Có thể trang đã được chuyển hoặc đổi tên. Hãy tìm trên trang web, hoặc xem tiếp một trong các trang dưới đây.',
  },
  search: 'Tìm trên trang web',
  home: 'Về trang chủ',
  popular: 'Trang được xem nhiều',
  site: {
    home: { label: 'Trang chủ', description: 'OpenLIT là gì và hoạt động ra sao' },
    pricing: { label: 'Bảng giá', description: 'Bản tự host miễn phí, Enterprise và Cloud' },
    compare: {
      label: 'So sánh',
      description: 'OpenLIT với Langfuse, LangSmith và các công cụ khác',
    },
    blogs: { label: 'Blog', description: 'Hướng dẫn và bài viết chuyên sâu (tiếng Anh)' },
    videos: { label: 'Video', description: 'Demo, bài nói và video ngắn (tiếng Anh)' },
  },
  productTitle: 'Bạn làm được gì với OpenLIT',
  definition: HOME_DEFINITION,
  product: {
    observability: {
      label: 'Observability cho agent',
      description: 'Trace kèm chi phí của từng lượt gọi LLM, công cụ, MCP và từng bước của agent',
    },
    evals: {
      label: 'Đánh giá',
      description: 'Đánh giá bằng LLM làm giám khảo, bằng code và bằng phản hồi của con người',
    },
    guardrails: {
      label: 'Guardrail',
      description: 'Phát hiện prompt injection, chủ đề nhạy cảm và giới hạn chủ đề',
    },
    prompts: {
      label: 'Prompt Hub',
      description: 'Prompt có phiên bản và biến, được lấy về khi chạy',
    },
    vault: { label: 'Vault', description: 'Lưu trữ mã hóa cho API key của LLM và các secret' },
    gpu: {
      label: 'Giám sát GPU',
      description: 'Số liệu GPU NVIDIA, AMD và Intel ngay cạnh lượt gọi AI',
    },
  },
  start: {
    title: 'Bắt đầu trace với hai dòng code',
    body: 'Tự host OpenLIT bằng Docker, rồi gắn SDK vào ứng dụng của bạn.',
    quickstart: 'Bắt đầu nhanh',
  },
}
