import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['Mọi agent', 'support-agent', 'checkout'],
  change: 'Đổi biểu đồ',
  spend: (days: string) => `CHI TIÊU AI · ${days.toUpperCase()}`,
  byAgent: 'CHI THEO AGENT',
  tokens: (days: string) => `TOKEN · ${days.toUpperCase()}`,
  byModel: 'CHI THEO MODEL',
  peak: (v: string) => `ĐỈNH ${v}`,
  delta: (v: string) => `${v} SO TUẦN TRƯỚC`,
  says: [
    (p: string) => `Chi tiêu tuần này giảm ${p}.`,
    (p: string) => `Chi tiêu support giảm ${p}.`,
    (p: string) => `Checkout tăng ${p}. Hừm.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `Mọi màn hình đang hiện ${f}: ${spend} tuần này, ${up ? 'tăng' : 'giảm'} ${p}.`,
  modes: ['cột dọc', 'thanh ngang', 'bảng'],
  newChart: 'Số liệu cũ, biểu đồ mới.',
  changed: (mode: string) => `Chi tiêu theo agent giờ hiển thị dạng ${mode}.`,
}

export default words
