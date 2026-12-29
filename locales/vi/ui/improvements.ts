import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => `Sửa: ${w}`,
  waste: (n: Numbers) => [
    `Prompt ${n.compact(8000)} token`,
    'Không cache',
    'gpt-5 cho FAQ',
    `Thử lại ${n.int(3)} lần`,
    'Lịch sử chat dài',
    'Embed trùng 2 lần',
  ],
  fixed: (w: string, v: string) => `Đã sửa: ${w}. Tiết kiệm ${v} mỗi tháng.`,
  said: (w: string, v: string) => `Đã sửa ${w}: đỡ ${v}`,
  saved: 'ĐỠ TỐN',
  play: '▶ CHƠI',
  playLabel: 'Chơi Đội vá rò rỉ, trò chơi của trang Cải tiến',
}

export default words
