import type en from '../../en/ui/roi-game'

/** Same shape as locales/en/ui/roi-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 균형점. 좌우 방향키로 달리기, 스페이스로 차기, Esc로 나가기.',
  budget: '% 예산 남음',
  hint: '마우스나 ← → 키로 달리고, 클릭이나 스페이스로 차기',
  hintTouch: '끌어서 보 위를 달리고, 탭해서 차기',
  goal: '에이전트는 예산을 쓰고, 벌어 온 보석은 예산을 채워요. 무거운 쪽의 반대편으로 달려 균형을 잡지 않으면 미끄러져요.',
  over: '예산이 바닥났어요!',
  brag: (score: string) =>
    `몸값 비싼 AI 에이전트를 시소에서 걷어차 ${score} 아꼈어요. 인사팀이 좀 보자네요.`,
  lost: '에이전트를 잃었어요!',
  paid: '본전 회수!',
  poor: '빨간 에이전트는 버는 것보다 더 써요. 차서 떨어뜨리세요',
  big: '큰 에이전트는 더 쓰고 더 벌어요. 기울기를 조심하세요',
}

export default words
