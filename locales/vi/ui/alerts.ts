import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'Nâng ngưỡng',
  lower: 'Hạ ngưỡng',
  spike: 'Tạo cú tăng vọt',
  spikeSoon: 'Chi tiêu sắp tăng vọt.',
  lineAt: (v: string) => `Đã chuyển ngưỡng cảnh báo sang ${v} mỗi giờ.`,
  fired: (x: string) => `Đã gửi cảnh báo tới #ai-cost: chi tiêu checkout gấp ${x} lần bình thường.`,
  card: (x: string) => `chi tiêu checkout gấp ${x} lần`,
  grouped: (v: string) => `${v} lần vượt ngưỡng, 1 tin nhắn`,
  resolved: 'Đã ổn: chi tiêu về dưới ngưỡng.',
  firing: 'CẢNH BÁO',
  ok: 'ĐÃ ỔN',
  now: 'vừa xong',
  app: 'APP',
  spend: 'CHI TIÊU',
  line: 'NGƯỠNG',
  alertAt: (v: string) => `BÁO ${v}`,
  otterFire: 'Chi tiêu tăng vọt. Đã gửi 1 tin.',
  otterCalm: 'Về dưới ngưỡng rồi.',
}

export default words
