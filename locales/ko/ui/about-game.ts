import type en from '../../en/ui/about-game'

/** Same shape as locales/en/ui/about-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 낚시. 왼쪽과 오른쪽 화살표로 바늘을 움직이고, 스페이스로 감고, Esc로 나갑니다.',
  lines: '남은 낚싯줄',
  hint: '마우스나 ← → 로 움직이세요. 클릭이나 스페이스로 감아올리기',
  hintTouch: '끌어서 바늘을 움직이세요',
  goal: '물고기 하나가 AI 호출 하나예요. 내려갈 때는 피하고, 올라올 때 낚으세요. 빛나는 건 낭비된 비용이에요.',
  over: '낚싯줄을 다 썼어요!',
  brag: (score: string) =>
    `낭비된 AI 비용을 낚으러 가서 ${score}어치를 건졌어요. 깜짝 청구서는 놓쳤습니다.`,
  deep: '이제 최대한 낚으세요. 깜짝 청구서는 줄을 끊어요!',
  whale: '아래에 아주 큰 녀석이 있어요',
  snap: '줄이 끊겼어요!',
}

export default words
