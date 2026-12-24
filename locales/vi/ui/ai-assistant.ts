import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: 'TRỢ LÝ OPENLIT',
  hello: 'Cứ hỏi đi. Tôi làm hộ được luôn.',
  approve: 'Duyệt',
  approved: 'ĐÃ DUYỆT',
  asked: (q: string) => `Bạn hỏi: ${q}`,
  waiting: 'Chưa có gì thay đổi khi bạn chưa duyệt.',
  perAnswer: (c: string) => `${c} / CÂU`,
  days: ['T2', 'T3', 'T4', 'T5'],
  qs: (n: Numbers) => [
    {
      ask: 'Đặt ngân sách cho support',
      answer: 'support-agent chiếm nửa chi tiêu tuần này.',
      propose: `Thêm cảnh báo ${n.per(n.usd(50), 'day')} cho support-agent?`,
      done: `Đã bật. Đến ${n.usd(50)} là tôi báo.`,
      made: `Đã duyệt. support-agent có cảnh báo ngân sách ${n.usd(50)} mỗi ngày.`,
    },
    {
      ask: 'Sao chi tiêu tăng vọt?',
      answer: 'Thứ Ba: gpt-4o thử lại, token tăng gấp đôi.',
      propose: 'Thêm bảng số lần thử lại theo model vào Chi tiêu?',
      done: 'Đã thêm vào dashboard của bạn.',
      made: 'Đã duyệt. Dashboard Chi tiêu có thêm bảng số lần thử lại theo model.',
    },
    {
      ask: 'Thử model rẻ hơn',
      answer: 'Câu trả lời ngắn của gpt-4o có thể chuyển sang gpt-4o-mini.',
      propose: `Lưu ${n.int(200)} câu trả lời thành bộ dữ liệu rồi chạy thử nghiệm?`,
      done: 'Đã lưu bộ dữ liệu. Giờ thì thử.',
      made: `Đã duyệt. ${n.int(200)} câu trả lời ngắn đã được lưu thành bộ dữ liệu.`,
    },
  ],
}

export default words
