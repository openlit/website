import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 도구 던지기. 위아래로 선반을 고르고, 스페이스로 던지고, 왼쪽으로 바꾸고, 오른쪽으로 게시하고, Escape로 나갑니다.',
  lives: '목숨',
  hint: '선반을 클릭해 도구를 던지세요. ↑ ↓ 와 스페이스도 돼요',
  hintTouch: '선반을 탭해 도구를 던지세요',
  goal: '에이전트가 작업대에 닿기 전에 보여 주는 도구를 주세요. 도구를 탭하면 바뀝니다.',
  over: '에이전트가 작업대에 도착했어요!',
  brag: (score: string) => `AI 에이전트에게 도구를 던져 ${score} 아꼈어요. 고맙다고 하더라고요.`,
  hand: '손에 든 것',
  swap: '⇅ 교체',
  publish: '게시',
  published: (v: string) => `${v} 전체 적용!`,
  ready: '게시 준비 완료: 모두가 한 번에 도구를 받아요',
  four: '네 번째 도구: MCP 서버',
  two: '큰 에이전트는 도구가 두 개 필요해요',
  fast: '서두르는 에이전트가 있어요',
  reached: '늦었어요!',
}

export default words
