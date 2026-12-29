import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'Nâng ngưỡng',
  lower: 'Hạ ngưỡng',
  spike: 'Tạo cú tăng vọt',
  lineAt: (v: string) => `Đã chuyển ngưỡng cảnh báo sang ${v} mỗi giờ.`,
  fired: (name: string, x: string) =>
    `Đã gửi cảnh báo tới #ai-cost: chi tiêu ${name} gấp ${x} lần bình thường.`,
  card: (x: string) => `gấp ${x} lần`,
  firing: 'CẢNH BÁO',
  alertAt: (v: string) => `BÁO ${v}`,
  otterFire: 'Đã vượt ngưỡng. Gửi 1 tin.',
  otterDone: 'Chi tiêu về lại bình thường.',
  otterCalm: 'Chi tiêu đang tăng.',
  play: '▶ CHƠI',
  playLabel: 'Chơi Đập Cú Tăng Vọt, trò chơi của trang Cảnh báo',
}

export default words
