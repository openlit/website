import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => `고치기: ${w}`,
  waste: (n: Numbers) => [
    `${n.compact(8000)} 토큰 프롬프트`,
    '캐시 없음',
    'FAQ에 gpt-5',
    `재시도 ${n.int(3)}회`,
    '긴 대화 기록',
    '중복 임베딩',
  ],
  fixed: (w: string, v: string) => `고침: ${w}. 매달 ${v} 절감.`,
  said: (w: string, v: string) => `${w} 해결: ${v} 절감`,
  saved: '절감',
  play: '▶ 플레이',
  playLabel: '개선 페이지 게임, 누수 순찰대 플레이하기',
}

export default words
