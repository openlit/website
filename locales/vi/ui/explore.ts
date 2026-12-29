import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: '▶ CHƠI',
  playLabel: 'Chơi Săn Ma, trò chơi của trang Khám phá',
  next: 'Phòng tiếp theo',
  nextRun: 'Lượt chạy tiếp theo',
  kinds: { model: 'GỌI MODEL', tool: 'GỌI TOOL', retrieval: 'TRUY XUẤT' },
  run: (agent: string) => `LƯỢT CHẠY ${agent}`,
  finds: [
    (share: string) => `Gửi lại toàn bộ lịch sử: ${share}`,
    (share: string) => `40 tài liệu cho một câu hỏi: ${share}`,
    (share: string) => `Cùng một tìm kiếm, 9 lần: ${share}`,
  ],
  step: (i: number, n: number, kind: string, cost: string) => `Bước ${i}/${n}: ${kind}, ${cost}.`,
}

export default words
