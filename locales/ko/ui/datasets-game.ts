import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 상자 채우기. 방향키로 고르고 옮기며, 스페이스로 집고 넣고, Escape로 나갑니다.',
  lives: '목숨',
  hint: '벨트 위의 예시를 상자로 끌어오세요',
  hintTouch: '벨트 위의 예시를 상자로 끌어오세요',
  goal: '한 줄을 가로나 세로로 채우면 포장됩니다. 좋은 예시가 쓰레기통에 빠지지 않게 하세요.',
  over: '목숨이 다했어요!',
  brag: (score: string) => `좋은 예시를 상자에 채워 ${score} 아꼈어요. 이삿짐센터 연락 기다립니다.`,
  version: (v: string) => `${v} 저장됨`,
  broken: '금이 간 예시는 나쁜 데이터예요. 쓰레기통에 맡기세요',
  sly: '이제 나쁜 예시도 멀쩡해 보여요. 금을 찾으세요',
  spoiled: '나쁜 데이터!',
  lost: '좋은 예시를 놓쳤어요!',
}

export default words
