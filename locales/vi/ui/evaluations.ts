import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['Dễ', 'Vừa', 'Khắt khe'],
  next: 'Câu tiếp theo',
  score: 'LIÊN QUAN',
  passRate: 'TỶ LỆ ĐẠT',
  bar: 'ĐẠT TỪ',
  pass: 'ĐẠT',
  fail: 'TRƯỢT',
  answers: [
    'Hoàn tiền mất 5 đến 7 ngày.',
    'Đặt lại ở Cài đặt > Bảo mật.',
    'Cửa hàng mở cửa lúc 9 giờ sáng.',
    'Chắc là màu xanh nhỉ?',
    'Được! Đây là bài thơ về mèo.',
    'Đơn của bạn giao vào thứ Hai.',
    'Thử tắt đi rồi bật lại xem.',
    'Gói này có 3 người dùng.',
    'Chắc là xem tài liệu ấy.',
    'Có, chạy được với Python 3.12.',
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `Được ${s} điểm. ${ok ? 'Đạt' : 'Trượt'} ở mức ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: đạt từ ${bar}. Đã lưu thành relevance v${v}. ${p}/${n} câu trả lời gần đây đạt.`,
  barSay: (name: string, bar: string) => `${name}: đạt từ ${bar}`,
}

export default words
