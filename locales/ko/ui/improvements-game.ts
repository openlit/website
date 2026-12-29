import type en from '../../en/ui/improvements-game'

/** Same shape as locales/en/ui/improvements-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 누수 순찰대. 방향키로 이동, 스페이스로 망치질, Esc로 나가기.',
  fixed: '곳 수리함',
  hint: '마우스를 옮기고 누르고 있으면 망치질. 방향키와 스페이스도 가능',
  hintTouch: '새는 곳으로 끌어가 누르고 있으면 망치질',
  goal: '새는 곳은 모두 낭비예요. 가장 비싼 곳부터 막으면 배수가 올라가요. 탱크가 바닥나지 않게 하세요.',
  over: '탱크가 바닥났어요!',
  brag: (score: string) => `예산 새는 곳을 망치로 때려 ${score} 아꼈어요. 배관공한테는 비밀이에요.`,
  tank: '남은 예산',
  next: '가장 비싼 누수',
  undone: '다시 새요!',
  costliest: '주황색 표가 가장 비싼 누수예요. 계속 그곳부터 막으면 ×5까지',
  shaky: '제대로 안 붙은 곳도 있어요. 흔들리는 철판은 한 번 더 치세요',
}

export default words
