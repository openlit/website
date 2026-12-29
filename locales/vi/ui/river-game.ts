import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'Trò chơi dòng sông OpenLIT. Nhấn Space để bay lên, Escape để thoát.',
  score: 'token đã đo',
  best: (n: string) => `Kỷ lục của bạn ${n}`,
  rate: (n: number) => `Đếm ×${n}`,
  cheaper: 'Lượt gọi sau rẻ hơn',
  hint: 'Nhấn Space hoặc chạm để bay lên',
  goal: 'Nhặt xu để đo nhiều hơn, chi ít hơn. Bay qua các lượt gọi màu đỏ.',
  collected: (n: string) => `kỹ thuật: ${n}`,
  over: 'Vượt ngân sách!',
  brag: (score: string) =>
    `Mình và một chú rái cá gắn tên lửa đã đo ${score} token AI. Rái cá làm gần hết.`,
  paused: 'Tạm dừng',
  again: 'Chơi lại',
  resume: 'Chơi tiếp',
  exit: 'Thoát trò chơi',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', 'prompt dài'],
  measure: ['Trace', 'Đánh giá', 'Đếm token', 'Giá mỗi lượt gọi'],
  optimize: ['Trúng cache', 'Model rẻ hơn', 'Prompt ngắn hơn', 'Định tuyến'],
}

export default words
