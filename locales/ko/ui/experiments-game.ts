import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 모델 레이스. 좌우 화살표로 더 작은 모델이나 큰 모델로 바꾸고 Escape로 나갑니다.',
  hint: '세 모델 위로 마우스를 옮기거나 ← →로 바꾸세요',
  hintTouch: '모델을 탭하면 바뀌어요',
  goal: '길에 맞는 모델을 고르세요. 쉬운 길은 작게, 가파르면 크게. 경계에서 딱 바꾸면 빨라져요. 기준선보다 앞서 가세요.',
  over: '기준선이 멀리 가 버렸어요!',
  brag: (score: string) =>
    `레이스 중에 AI 모델을 갈아타서 ${score} 아꼈어요. 정비팀이 월급을 올려 달래요.`,
  lead: '앞선 거리',
  sizes: ['소형', '중형', '대형'],
  baseline: '기준선',
  perfect: '완벽해요!',
  tooSmall: '너무 작아요!',
  tooBig: '너무 커서 비싸요!',
  pass: 'CI 통과!',
  fail: 'CI 실패!',
  grey: '회색 길은 경사를 보고 고르세요',
}

export default words
