import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 급증 두더지 잡기. 좌우 화살표로 움직이고 스페이스로 치며 Escape로 나갑니다.',
  lives: '목숨',
  hint: '막대가 빨개지면 클릭하세요. ← →와 스페이스도 돼요',
  hintTouch: '막대가 빨개지면 탭하세요',
  goal: '빨간색은 지출이 알림 기준선을 넘었다는 뜻이에요. 꼭대기에 닿기 전에 치세요.',
  over: '예산이 바닥났어요!',
  brag: (score: string) => `재무팀이 눈치채기 전에 AI 비용 급증을 ${score}어치 때려잡았어요.`,
  missed: '늦었어요!',
  false: '잘못된 알림!',
  close: '가까이만 오는 것도 있어요. 빨개질 때까지 기다리세요',
  hats: '안전모는 두 번 쳐야 해요',
  rush: '보너스! 전부 치세요',
  alert: '알림',
}

export default words
