import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['관대', '보통', '엄격'],
  next: '다음 답변',
  score: '관련성',
  passRate: '통과율',
  bar: '통과 기준',
  pass: '통과',
  fail: '실패',
  answers: [
    '환불은 5~7일 걸립니다.',
    '설정 > 보안에서 재설정하세요.',
    '매장은 오전 9시에 엽니다.',
    '아마 파란색 아닐까요?',
    '네! 고양이 시를 써 드릴게요.',
    '주문은 월요일에 발송됩니다.',
    '껐다가 다시 켜 보세요.',
    '이 요금제는 3명까지 씁니다.',
    '문서를 보시면 있을 거예요.',
    '네, Python 3.12에서 됩니다.',
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `점수 ${s}, 기준 ${bar}: ${ok ? '통과' : '실패'}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: 통과 기준 ${bar}. relevance v${v} 버전으로 저장했습니다. 최근 답변 ${n}개 중 ${p}개가 통과합니다.`,
  barSay: (name: string, bar: string) => `${name}: 통과 기준 ${bar}`,
}

export default words
