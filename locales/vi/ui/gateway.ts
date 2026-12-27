import type en from '../../en/ui/gateway'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: 'Gửi lượt gọi',
  again: 'Hỏi lại',
  takeDown: (p: string) => `Cho ${p} sập`,
  bringBack: (p: string) => `Bật lại ${p}`,
  isDown: (p: string) => `${p} sập rồi.`,
  isUp: (p: string) => `${p} chạy lại rồi.`,
  spend: 'ĐÃ CHI',
  saved: 'ĐỠ TỐN',
  cache: 'CACHE',
  cached: (v: string) => `CACHE ${v}`,
  cacheHit: 'Có trong cache. Miễn phí!',
  refused: 'Hết ngân sách. Từ chối gọi.',
  reset: 'Sang tháng mới: ngân sách đặt lại.',
  allDown: 'Mọi nhà cung cấp đều sập!',
  fellBack: (from: string, to: string) => `${from} sập. Đã chuyển sang ${to}.`,
  another: 'Thêm lượt gọi nữa...',
  play: '▶ CHƠI',
  playLabel: 'Chơi trò Bảo vệ ngân sách',
}

export default words
