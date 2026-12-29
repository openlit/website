import type en from '../../en/ui/topics-game'

/** Same shape as locales/en/ui/topics-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 토픽 슬래시. 화살표 키로 칼을 움직이고 Escape로 나갑니다.',
  left: '남은 기회',
  hint: '마우스로 질문을 긋거나 화살표 키를 쓰세요',
  hintTouch: '질문을 밀어서 베세요',
  goal: '질문이 떨어지기 전에 베세요. 같은 색을 셋 이상 이어서 베면 토픽을 찾아요.',
  over: '너무 많이 놓쳤어요!',
  brag: (score: string) => `AI 질문을 과일처럼 썰어 ${score} 아꼈어요. 불만은 스팸만 있었습니다.`,
  spam: '스팸',
  spamCut: '스팸! −2',
  tipSpam: '빨간 건 스팸이에요. 베지 마세요',
  tipHot: '뜨거운 토픽! 계속 베세요',
}

export default words
