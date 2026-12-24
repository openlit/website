import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: '실행 다시 보기',
  next: '다음 단계',
  prev: '이전 단계',
  title: '트레이스 · SUPPORT-AGENT 실행',
  total: '실행 비용',
  tok: (n: string) => `${n} 토큰`,
  replaying: (n: number, cost: string) => `실행을 다시 봅니다: 총 ${n}단계, 비용 ${cost}.`,
  step: (i: number, n: number, name: string, detail: string) =>
    `${n}단계 중 ${i}단계: ${name}, ${detail}.`,
}

export default words
