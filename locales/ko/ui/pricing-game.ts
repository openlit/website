import type en from '../../en/ui/pricing-game'

/** Same shape as locales/en/ui/pricing-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 요금제 핀볼. 왼쪽과 오른쪽 화살표로 플리퍼를 움직이고, 스페이스로 둘 다, Esc로 나갑니다.',
  balls: '남은 공',
  hint: '← 와 → 를 누르거나 양쪽을 클릭해 튕기세요',
  hintTouch: '왼쪽이나 오른쪽을 눌러 튕기세요',
  goal: '부딪힐 때마다 토큰이 기록돼요. 요금제를 채우고 문을 지나 다음 층으로 쏘아 올리세요.',
  over: '공을 다 썼어요!',
  brag: (score: string) => `핀볼로 ${score} 아끼고 예산 계획이라고 불렀어요.`,
  open: '문 열림!',
  shoot: '문으로 쏘아 올려 다음 요금제로 가세요',
  top: '꼭대기 층! 채우면 잭팟이에요',
  jackpot: '잭팟!',
  again: '공을 살렸어요!',
}

export default words
