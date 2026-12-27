import type en from '../../en/ui/ai-assistant'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/ai-assistant.ts. */
const words: typeof en = {
  play: '▶ 플레이',
  playLabel: 'AI 어시스턴트 게임, 레킹 봇 플레이',
  approve: '승인',
  approved: '승인됨',
  waiting: '승인 전에는 아무것도 바뀌지 않아요.',
  panels: {
    dashboard: '대시보드',
    budget: '예산',
    evaluation: '평가',
    alert: '알림',
    dataset: '데이터셋',
    experiment: '실험',
  },
  asks: (n: Numbers) => [
    {
      ask: '지출이 왜 급증했어?',
      answer: '화요일 재시도요. 차트로 볼까요?',
      done: '이제 잘 보이네.',
      made: '승인했습니다. 대시보드가 설치됐습니다.',
    },
    {
      ask: '지원팀 예산 지켜 줘',
      answer: `하루 ${n.usd(50)}로 제한할까요?`,
      done: '이제 놀랄 일 없겠어.',
      made: `승인했습니다. 하루 ${n.usd(50)} 예산이 설치됐습니다.`,
    },
    {
      ask: '어떤 에이전트가 제일 실패해?',
      answer: '결제요. 알림을 추가할까요?',
      done: '내가 먼저 알겠네.',
      made: '승인했습니다. 알림이 설치됐습니다.',
    },
    {
      ask: '더 저렴한 모델 테스트해 줘',
      answer: '먼저 실험을 돌려 볼까요?',
      done: '숫자로 정하자.',
      made: '승인했습니다. 실험이 설치됐습니다.',
    },
  ],
}

export default words
