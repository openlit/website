import type en from '../../en/ui/bumper-game'

/** Same shape as locales/en/ui/bumper-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 범퍼카. 좌우 화살표로 운전, 스페이스로 가속, Escape로 나갑니다.',
  lives: '목숨',
  hint: '마우스나 ← →로 운전하고 클릭이나 스페이스로 가속하세요',
  hintTouch: '끌어서 운전, 탭해서 가속',
  goal: '청구서는 해당 에이전트의 예산을 깎아 먹어요. 떨어뜨리면 다시 차올라요.',
  over: '게임 오버!',
  brag: (score: string) =>
    `범퍼카로 AI 청구서 ${score}어치를 들이받았어요. 아직 보험 청구는 없습니다.`,
  budget: '남은 예산',
  overBudget: '예산 초과!',
  big: '큰 청구서는 무거워요. 가속해서 부딪치세요!',
  late: '빨간 차는 돌진해요. 가속해서 정면으로 맞서세요!',
}

export default words
