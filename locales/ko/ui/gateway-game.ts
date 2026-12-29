import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 예산 지키기. 방향키로 이동, 스페이스로 발사, Esc 키로 나가기.',
  tokens: '토큰 라우팅',
  overspent: '초과 지출',
  hint: '방향키로 이동, 스페이스로 발사',
  hintTouch: '드래그로 이동',
  goal: '떨어지는 호출을 맞혀 비용을 줄이세요. 제값으로 떨어진 호출은 예산을 깎아요.',
  over: '예산 초과!',
  brag: (score: string) =>
    `블래스터로 AI 청구서에서 ${score}어치를 쏴 떨어뜨렸어요. 시비는 청구서가 먼저 걸었습니다.`,
  huge: '초대형 프롬프트',
  down: (p: string) => `${p} 다운! 폴백을 잡으세요.`,
  up: (p: string) => `${p} 복구 완료.`,
  hugeComes: '초대형 프롬프트 등장!',
  free: '무료',
  blocked: '차단',
  powers: {
    cache: '캐시',
    fallback: '폴백',
    routing: '스마트 라우팅',
    cap: '예산 한도',
  },
  got: {
    cache: '캐시 적중: 반복 호출 무료',
    fallback: '폴백: 호출 경로 변경',
    routing: '스마트 라우팅: 3연발',
    cap: '예산 한도: 다음 3번 차단',
  },
}

export default words
