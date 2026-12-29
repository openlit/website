import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `${t} 열기`,
  topics: ['환불', '주문 상태', '반품', '선물 포장', '로그인', '결제'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · 건당 ${cost} · 실패 ${fail}`,
  said: (line: string, hot: boolean) => (hot ? `${line}. 실패율이 평균보다 높아요.` : `${line}.`),
  asks: ['환불은 언제 되나요?', '제 주문은 어디 있나요?', '반품할 수 있나요?', '선물 포장 되나요?'],
  table: '토픽',
  play: '▶ 플레이',
  playLabel: '토픽 페이지 게임, 토픽 슬래시 플레이',
  hotTag: '주의',
}

export default words
