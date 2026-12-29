import type en from '../../en/ui/gateway'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: '호출 보내기',
  again: '다시 물어보기',
  takeDown: (p: string) => `${p} 중단`,
  bringBack: (p: string) => `${p} 복구`,
  isDown: (p: string) => `${p} 장애 발생.`,
  isUp: (p: string) => `${p} 복구 완료.`,
  spend: '지출',
  saved: '절감',
  cache: '캐시',
  cached: (v: string) => `캐시 ${v}`,
  cacheHit: '캐시 적중. 답변이 공짜!',
  refused: '예산 소진. 호출을 거부했어요.',
  reset: '새 달이 되어 예산을 초기화했어요.',
  allDown: '모든 제공업체가 멈췄어요!',
  fellBack: (from: string, to: string) => `${from} 장애. ${to} 쪽으로 전환!`,
  another: '호출이 또 왔어요...',
  play: '▶ 플레이',
  playLabel: '예산 지키기 게임 하기',
}

export default words
