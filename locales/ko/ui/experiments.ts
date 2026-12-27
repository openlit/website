import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: '출발',
  dataset: (v: number) => `데이터셋 v${v}`,
  pinned: (v: number) => `데이터셋 V${v} · 고정됨`,
  play: '▶ 플레이',
  playLabel: '실험 페이지 게임, 모델 레이스 플레이',
  ci: 'CI',
  pass: '통과',
  fail: '실패',
  pin: (v: number) => `데이터셋 v${v} 버전을 고정했습니다. ‘출발’을 눌러 실행하세요.`,
  wins: (name: string, q: string, c: string) => `${name} 승리: ${q}, 비용 ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `CI 통과: 우승 모델이 기준선 ${b} 이상입니다.`
      : `CI 실패: 우승 모델이 기준선 ${b}에 못 미칩니다.`,
}

export default words
