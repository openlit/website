import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `Thả ${v} yêu cầu`,
  open: (t: string) => `Mở ${t}`,
  topics: ['Hoàn tiền', 'Tình trạng đơn', 'Trả hàng', 'Gói quà'],
  dropped: (v: string) => `Đã thả ${v} yêu cầu vào máy phân loại.`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · ${cost} mỗi lượt · lỗi ${fail}`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}. Tỷ lệ lỗi ở đây cao hơn trung bình.` : `${line}.`,
  hotTag: 'NÓNG',
  sorter: 'PHÂN LOẠI',
  requests: 'YÊU CẦU',
  avgFail: 'LỖI TB',
}

export default words
