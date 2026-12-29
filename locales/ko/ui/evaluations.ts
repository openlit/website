import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['관대', '보통', '엄격'],
  next: '다음 답변',
  score: '관련성',
  passRate: '통과율',
  bar: '통과 기준',
  pass: '통과',
  fail: '실패',
  play: '▶ 플레이',
  playLabel: '평가 게임 ‘내가 심사위원’ 하기',
  stamped: (s: string, ok: boolean, bar: string) =>
    `점수 ${s}, 기준 ${bar}: ${ok ? '통과' : '실패'}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: 통과 기준 ${bar}. relevance v${v} 버전으로 저장했습니다. 최근 답변 ${n}개 중 ${p}개가 통과합니다.`,
}

export default words
