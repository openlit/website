import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  title: 'OPENLIT 어시스턴트',
  hello: '무엇이든 물어보세요. 작업도 맡기세요.',
  approve: '승인',
  approved: '승인됨',
  asked: (q: string) => `질문: ${q}`,
  waiting: '승인 전에는 아무것도 바뀌지 않아요.',
  perAnswer: (c: string) => `답변당 ${c}`,
  days: ['월', '화', '수', '목'],
  qs: (n: Numbers) => [
    {
      ask: 'support 예산 설정해 줘',
      answer: 'support-agent가 이번 주 지출의 절반이에요.',
      propose: `support-agent에 하루 ${n.usd(50)} 예산 알림을 추가할까요?`,
      done: `알림을 켰어요. ${n.usd(50)}에 울려요.`,
      made: `승인했습니다. 이제 support-agent에 하루 ${n.usd(50)} 예산 알림이 적용됩니다.`,
    },
    {
      ask: '지출이 왜 급증했어?',
      answer: '화요일 gpt-4o 재시도로 토큰이 두 배가 됐어요.',
      propose: '지출 대시보드에 모델별 재시도 패널을 추가할까요?',
      done: '대시보드에 패널을 추가했어요.',
      made: '승인했습니다. 지출 대시보드에 모델별 재시도 패널이 생겼습니다.',
    },
    {
      ask: '더 저렴한 모델 테스트해 줘',
      answer: 'gpt-4o의 짧은 답변은 gpt-4o-mini로도 돼요.',
      propose: `답변 ${n.int(200)}개를 데이터셋으로 저장하고 실험할까요?`,
      done: '데이터셋을 저장했어요. 이제 테스트해요.',
      made: `승인했습니다. 짧은 답변 ${n.int(200)}개를 데이터셋으로 저장했습니다.`,
    },
  ],
}

export default words
