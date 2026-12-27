import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `Mở ${t}`,
  topics: ['Hoàn tiền', 'Tình trạng đơn', 'Trả hàng', 'Gói quà', 'Đăng nhập', 'Thanh toán'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · ${cost} mỗi lượt · lỗi ${fail}`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}. Tỷ lệ lỗi ở đây cao hơn trung bình.` : `${line}.`,
  asks: [
    'Tiền hoàn của tôi đâu?',
    'Đơn của tôi đâu rồi?',
    'Tôi trả hàng được không?',
    'Gói quà giúp tôi nhé?',
  ],
  table: 'CHỦ ĐỀ',
  play: '▶ CHƠI',
  playLabel: 'Chơi Chém Chủ Đề, trò chơi của trang Topics',
  hotTag: 'NÓNG',
}

export default words
