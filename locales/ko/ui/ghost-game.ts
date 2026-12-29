import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 유령 사냥. 좌우 화살표로 등불을 돌리고 Escape로 나갑니다.',
  big: '큰 유령은 둘로 갈라져요!',
  shy: '초록 유령은 피해요. 눈이 감길 때 비추세요',
  coins: '남은 코인',
  hint: '마우스나 ← →로 불빛을 비추세요',
  hintTouch: '드래그해서 불빛을 비추세요',
  goal: '유령이 터질 때까지 불빛을 비추세요. 코인을 빼앗기지 마세요.',
  over: '몽땅 털렸어요!',
  brag: (score: string) =>
    `AI 예산에 붙은 유령을 잡아 ${score} 아꼈어요. 이제 어떤 청구서도 안 무서워요.`,
}

export default words
