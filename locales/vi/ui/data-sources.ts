import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `Kết nối ${s}`,
  signals: ['TRACE', 'METRIC', 'LOG'],
  copies: 'SỐ BẢN SAO',
  reading: (s: string) => `Đọc ${s} tại chỗ. Không sao chép gì.`,
  readingStatus: (s: string) => `Đã kết nối ${s} và đọc tại chỗ. Số bản sao: 0.`,
  play: '▶ CHƠI',
  playLabel: 'Chơi Nối Ống, trò chơi của trang Nguồn dữ liệu',
}

export default words
