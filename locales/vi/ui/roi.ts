import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['Agent hỗ trợ', 'Agent hoàn tiền', 'Viết nội dung', 'Thanh toán'],
  cost: 'CHI PHÍ',
  value: 'GIÁ TRỊ',
  roi: 'ROI',
  times: (r: string) => `${r}x`,
  on: (a: string, c: string, v: string) => `${a} · chi phí ${c} · giá trị ${v}`,
  cheer: 'Đáng tiền!',
  poor: 'Tốn nhiều hơn kiếm được.',
  play: '▶ CHƠI',
  playLabel: 'Chơi Điểm cân bằng, trò chơi của trang ROI',
}

export default words
