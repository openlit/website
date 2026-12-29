import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 레킹 봇. 좌우 방향키로 크레인 이동, Esc 키로 나가기.',
  armour: '헬멧 벌레! 더 빠르게 치거나 두 번 치세요',
  flyers: '나는 벌레! 더 높이 휘두르세요',
  hint: '마우스나 ← → 키로 휘두르기',
  hintTouch: '드래그로 휘두르기',
  goal: '쇠공을 휘둘러 비용 벌레가 스택을 먹기 전에 날려 버리세요.',
  over: '스택이 다 먹혔어요!',
  brag: (score: string) =>
    `비용 벌레에게 철구를 휘둘러 ${score} 아꼈어요. 벌레들이 자초한 일이에요.`,
}

export default words
