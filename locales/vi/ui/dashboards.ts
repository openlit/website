import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: '▶ CHƠI',
  playLabel: 'Chơi Xe Điện Đụng, trò chơi của trang Dashboards',
  filters: ['Mọi agent', 'support-agent', 'checkout'],
  spend: (days: string) => `CHI TIÊU AI · ${days.toUpperCase()}`,
  tokens: (days: string) => `TOKEN · ${days.toUpperCase()}`,
  byModel: 'CHI THEO MODEL',
  says: [
    (p: string) => `Chi tiêu tuần này giảm ${p}.`,
    (p: string) => `Chi tiêu support giảm ${p}.`,
    (p: string) => `Checkout tăng ${p}. Hừm.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `Mọi biểu đồ đang hiện ${f}: ${spend} tuần này, ${up ? 'tăng' : 'giảm'} ${p}.`,
}

export default words
