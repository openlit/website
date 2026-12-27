import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['셀프 호스팅', 'Free', 'Pro', 'Max', 'Enterprise'],
  say: [
    '셀프 호스팅: 내 서버에서 무료로.',
    (zero: string) => `Free: ${zero}로 시작해요.`,
    'Pro: 성장할 여유가 더 생겨요.',
    'Max: 가장 넉넉해요.',
    'Enterprise: 회사 전체가 함께!',
  ],
  tracks: (n: string) => `월 ${n} 토큰`,
  play: '▶ 시작',
  playLabel: '요금 페이지 게임, 요금제 핀볼 하기',
}

export default words
