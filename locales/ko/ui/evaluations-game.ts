import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 내가 심사위원. 오른쪽 화살표는 통과, 왼쪽 화살표는 실패, Escape로 나갑니다.',
  quality: '품질',
  hint: '양옆을 클릭하거나 ← →로 실패나 통과를 정하세요',
  hintTouch: '밀거나 탭하세요. 왼쪽은 실패, 오른쪽은 통과',
  goal: '판에 적힌 규칙을 모두 지킨 답변만 통과. 나머지는 시간 안에 실패로 보내세요.',
  over: '품질이 0이 됐어요!',
  brag: (score: string) =>
    `시간에 쫓기며 AI 답변을 심사해 ${score} 아꼈어요. 로봇들이 항소 중입니다.`,
  newRules: '새 규칙',
  late: '너무 늦었어요!',
  wasFine: '그건 괜찮았어요!',
  polite: '친절함',
  topic: '주제에 맞음',
  source: '출처 있음',
  cost: '저비용',
  not: { polite: '무례해요!', topic: '주제 이탈!', source: '출처 없음!', cost: '너무 비싸요!' },
  tips: {
    polite: '웃는 얼굴은 통과, 찡그린 얼굴은 실패',
    topic: '주제에 맞음: 두 그림이 같아야 해요',
    source: '파란 태그가 출처예요',
    cost: '저비용: 동전 세 개 말고 하나',
  },
}

export default words
