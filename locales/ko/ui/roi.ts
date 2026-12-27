import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['고객지원', '환불 처리', '카피라이터', '결제'],
  cost: '비용',
  value: '가치',
  roi: 'ROI',
  times: (r: string) => `${r}배`,
  on: (a: string, c: string, v: string) => `${a} · 비용 ${c} · 가치 ${v}`,
  cheer: '제값을 해요!',
  poor: '버는 것보다 더 써요.',
  play: '▶ 플레이',
  playLabel: 'ROI 페이지 게임, 균형점 플레이하기',
}

export default words
