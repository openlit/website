import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'Thêm từ traffic',
  save: 'Lưu phiên bản',
  pin: 'Ghim để thử nghiệm',
  packing: 'Traffic thật. Đang đóng gói.',
  cracked: 'Mẫu này nứt. Cho vào thùng rác.',
  added: (v: number, n: string) => `Bản nháp v${v} hiện có ${n} mục.`,
  saved: (v: number, n: string) => `Đã lưu v${v} với ${n} mục.`,
  savedStatus: (v: number, n: string, next: number) =>
    `Đã lưu v${v} với ${n} mục. Thay đổi tiếp theo sẽ là v${next}.`,
  pinned: (v: number, n: string) => `v${v} · ${n} mục · đã ghim`,
  pinnedStatus: (v: number, n: string) =>
    `Đã ghim v${v} với ${n} mục. Từ giờ thử nghiệm chạy trên đúng phiên bản này.`,
  play: '▶ CHƠI',
  playLabel: 'Chơi Xếp Thùng, trò chơi của trang Datasets',
}

export default words
