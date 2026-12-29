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
  play: '▶ CHƠI',
  playLabel: 'Chơi Bạn Là Giám Khảo, trò chơi của Đánh giá',
  stamped: (s: string, ok: boolean, bar: string) =>
    `Được ${s} điểm. ${ok ? 'Đạt' : 'Trượt'} ở mức ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: đạt từ ${bar}. Đã lưu thành relevance v${v}. ${p}/${n} câu trả lời gần đây đạt.`,
}

export default words
