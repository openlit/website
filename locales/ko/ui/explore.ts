import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: '▶ 플레이',
  playLabel: '탐색 페이지 게임, 유령 사냥 하기',
  next: '다음 방',
  nextRun: '다음 실행',
  kinds: { model: '모델 호출', tool: '도구 호출', retrieval: '검색' },
  run: (agent: string) => `${agent} 실행`,
  finds: [
    (share: string) => `전체 기록을 또 전송: ${share}`,
    (share: string) => `질문 하나에 문서 40개: ${share}`,
    (share: string) => `같은 검색을 9번: ${share}`,
  ],
  step: (i: number, n: number, kind: string, cost: string) =>
    `${n}단계 중 ${i}단계: ${kind}, ${cost}.`,
}

export default words
