import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: '다음 잡초 뽑기',
  pullAll: '모두 뽑기',
  findMore: '낭비 더 찾기',
  weeds: (n: Numbers) => [
    `${n.compact(8000)} 토큰 프롬프트`,
    '캐시 없음',
    'FAQ에 gpt-5',
    `재시도 ${n.int(3)}회`,
    '긴 대화 기록',
    '중복 임베딩',
    '장황한 답변',
    '태그에 큰 모델',
  ],
  walking: (w: string) => `절감액이 가장 큰 곳으로: ${w}.`,
  pulled: (v: string) => `뽑았어요. ${v}, 확인 중...`,
  verified: (w: string, v: string) => `확인 완료: ${w}, 매달 ${v} 절감.`,
  found: (v: string) => `낭비를 ${v}개 더 찾았어요.`,
  full: '화단이 꽉 찼어요. 잡초부터 뽑아 주세요.',
  clean: '남은 낭비가 없어요. 더 찾을까요?',
  saved: '절감',
  next: '다음',
  none: '없음',
  checking: '확인 중',
  verifiedTag: '확인됨',
}

export default words
