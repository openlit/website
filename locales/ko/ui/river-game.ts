import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 리버 게임. 스페이스 키로 부스트, Esc 키로 나가기.',
  score: '측정한 토큰',
  best: (n: string) => `최고 기록 ${n}`,
  rate: (n: number) => `측정 ×${n}`,
  cheaper: '다음 호출 할인',
  hint: '스페이스나 탭으로 부스트',
  goal: '코인을 모아 더 많이 측정하고 덜 쓰세요. 빨간 호출은 날아서 피하세요.',
  collected: (n: string) => `기법: ${n}`,
  over: '예산 초과!',
  brag: (score: string) =>
    `로켓 단 수달과 함께 AI 토큰 ${score}개를 측정했어요. 일은 거의 수달이 했습니다.`,
  paused: '일시정지',
  again: '다시 하기',
  resume: '계속하기',
  exit: '게임 나가기',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', '긴 프롬프트'],
  measure: ['트레이스', '평가', '토큰 수', '호출당 비용'],
  optimize: ['캐시 적중', '저렴한 모델', '짧은 프롬프트', '스마트 라우팅'],
}

export default words
