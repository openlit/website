import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'Thêm từ traffic',
  save: 'Lưu phiên bản',
  pin: 'Ghim để thử nghiệm',
  draft: 'NHÁP',
  pinnedLabel: 'ĐÃ GHIM',
  prod: 'PROD',
  shelf: 'BẢN ĐÃ LƯU',
  packing: 'Traffic thật. Đang đóng gói.',
  adding: (v: number) => `Bốn trace từ production đang vào bản nháp v${v}.`,
  added: (v: number, n: string) => `Bản nháp v${v} hiện có ${n} mục.`,
  nothing: 'Chưa có gì mới để lưu.',
  saved: (v: number, n: string) => `Đã lưu v${v} với ${n} mục.`,
  savedStatus: (v: number, n: string, next: number) =>
    `Đã lưu v${v} với ${n} mục. Thay đổi tiếp theo sẽ là v${next}.`,
  pinned: (v: number, n: string) => `v${v} · ${n} mục · đã ghim`,
  pinnedStatus: (v: number, n: string) =>
    `Đã ghim v${v} với ${n} mục. Từ giờ thử nghiệm chạy trên đúng phiên bản này.`,
}

export default words
