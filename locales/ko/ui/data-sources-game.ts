import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 파이프 잇기. 방향키로 파이프를 고르고, 스페이스로 돌리고, Escape로 나갑니다.',
  lives: '목숨',
  hint: '파이프를 클릭해 돌리세요. 방향키와 스페이스도 돼요',
  hintTouch: '파이프를 탭해 돌리세요',
  goal: '시간 막대가 다하기 전에 불 켜진 저장소를 OpenLIT에 이으세요. 신호를 지나면 점수가 더 붙어요.',
  over: '너무 많이 샜어요!',
  brag: (score: string) =>
    `무면허 데이터 배관공으로 일해서 ${score} 아꼈어요. 바닥이 미끄러우니 조심하세요.`,
  joined: '연결됐어요!',
  spilled: '샜어요!',
  two: '이제 두 저장소가 동시에 기다릴 수 있어요',
}

export default words
