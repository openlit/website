import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `요청 ${v}개 넣기`,
  open: (t: string) => `${t} 열기`,
  topics: ['환불', '주문 상태', '반품', '선물 포장'],
  dropped: (v: string) => `요청 ${v}개를 분류기에 넣었습니다.`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · 건당 ${cost} · 실패 ${fail}`,
  said: (line: string, hot: boolean) => (hot ? `${line}. 실패율이 평균보다 높아요.` : `${line}.`),
  hotTag: '주의',
  sorter: '분류기',
  requests: '요청',
  avgFail: '평균 실패',
}

export default words
