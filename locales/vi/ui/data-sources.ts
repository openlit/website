import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `Kết nối ${s}`,
  signals: ['TRACE', 'METRIC', 'LOG'],
  copies: 'SỐ BẢN SAO',
  connected: 'ĐÃ KẾT NỐI',
  zero: '+0 bản sao',
  reading: (s: string) => `Đọc ${s} tại chỗ. Không sao chép gì.`,
  readingStatus: (s: string, n: number) =>
    `Đã kết nối ${s} và đọc tại chỗ. Đã kết nối ${n}/4 kho. Số bản sao: 0.`,
  closed: (s: string, n: number) => `Đã ngắt ${s}. Đang kết nối ${n}/4 kho. Số bản sao: 0.`,
  closedSay: (s: string) => `Đã khóa van ${s}.`,
}

export default words
