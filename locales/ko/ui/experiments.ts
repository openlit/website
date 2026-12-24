import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: '출발',
  racing: '경주 중...',
  dataset: (v: number) => `데이터셋 v${v}`,
  pinned: (v: number) => `데이터셋 V${v} · 고정됨`,
  baseline: '기준선',
  ci: 'CI',
  pass: '통과',
  fail: '실패',
  wait: '...',
  finish: '결승선',
  off: '자, 출발했어요!',
  pin: (v: number) => `데이터셋 v${v} 버전을 고정했습니다. ‘출발’을 눌러 실행하세요.`,
  wins: (name: string, q: string, c: string) => `${name} 승리: ${q}, 비용 ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `CI 통과: 우승 모델이 기준선 ${b} 이상입니다.`
      : `CI 실패: 우승 모델이 기준선 ${b}에 못 미칩니다.`,
  first: (name: string) => `먼저 들어온 건 ${name}. 하지만 속도가 점수는 아니에요.`,
}

export default words
