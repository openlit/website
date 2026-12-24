import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: 'Nhổ cây tiếp',
  pullAll: 'Nhổ hết',
  findMore: 'Tìm thêm lãng phí',
  weeds: (n: Numbers) => [
    `Prompt ${n.compact(8000)} token`,
    'Không cache',
    'gpt-5 cho FAQ',
    `Thử lại ${n.int(3)} lần`,
    'Lịch sử chat dài',
    'Embed trùng 2 lần',
    'Trả lời dài dòng',
    'Model lớn gắn thẻ',
  ],
  walking: (w: string) => `Đến chỗ tiết kiệm nhiều nhất: ${w}.`,
  pulled: (v: string) => `Đã nhổ. ${v}, đang kiểm tra...`,
  verified: (w: string, v: string) => `Đã kiểm tra: ${w}, tiết kiệm ${v} mỗi tháng.`,
  found: (v: string) => `Tìm thêm được ${v} chỗ lãng phí.`,
  full: 'Luống đầy rồi. Nhổ bớt cỏ đã.',
  clean: 'Hết lãng phí. Tìm thêm nhé?',
  saved: 'ĐỠ TỐN',
  next: 'TIẾP',
  none: 'HẾT',
  checking: 'ĐANG KIỂM',
  verifiedTag: 'ĐÃ KIỂM',
}

export default words
