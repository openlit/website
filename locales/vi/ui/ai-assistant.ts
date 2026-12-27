import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: '▶ CHƠI',
  playLabel: 'Chơi Robot Phá Dỡ, trò chơi của Trợ lý AI',
  approve: 'Duyệt',
  approved: 'ĐÃ DUYỆT',
  waiting: 'Chưa có gì thay đổi khi bạn chưa duyệt.',
  panels: {
    dashboard: 'DASHBOARD',
    budget: 'NGÂN SÁCH',
    evaluation: 'ĐÁNH GIÁ',
    alert: 'CẢNH BÁO',
    dataset: 'BỘ DỮ LIỆU',
    experiment: 'THỬ NGHIỆM',
  },
  asks: (n: Numbers) => [
    {
      ask: 'Sao chi tiêu tăng vọt?',
      answer: 'Thứ Ba thử lại nhiều. Vẽ nhé?',
      done: 'Giờ thì thấy rõ rồi.',
      made: 'Đã duyệt. Dashboard đã vào vị trí.',
    },
    {
      ask: 'Giữ support đúng ngân sách',
      answer: `Giới hạn ${n.per(n.usd(50), 'day')}?`,
      done: 'Hết bất ngờ rồi.',
      made: `Đã duyệt. Ngân sách ${n.usd(50)} mỗi ngày đã vào vị trí.`,
    },
    {
      ask: 'Agent nào hay lỗi nhất?',
      answer: 'Thanh toán. Thêm cảnh báo?',
      done: 'Tôi sẽ biết đầu tiên.',
      made: 'Đã duyệt. Cảnh báo đã vào vị trí.',
    },
    {
      ask: 'Thử model rẻ hơn',
      answer: 'Chạy thử nghiệm trước nhé?',
      done: 'Để số liệu quyết định.',
      made: 'Đã duyệt. Thử nghiệm đã vào vị trí.',
    },
  ],
}

export default words
