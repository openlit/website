import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: '웨이브',
  saved: '절감',
  record: '신기록!',
  best: '최고 기록',
  paused: '일시정지',
  again: '다시 하기',
  resume: '계속하기',
  exit: '게임 나가기',
  games: {
    about: '낚시',
    alerts: '급증 두더지 잡기',
    bumper: '범퍼카',
    'data-sources': '파이프 잇기',
    datasets: '상자 채우기',
    evaluations: '내가 심사위원',
    experiments: '모델 레이스',
    gateway: '예산 지키기',
    ghost: '유령 사냥',
    improvements: '누수 순찰대',
    pricing: '요금제 핀볼',
    river: '리버 게임',
    roi: '균형점',
    toolkit: '도구 던지기',
    topics: '토픽 슬래시',
    wreck: '레킹 봇',
  },
  brag: {
    about: (score: string) =>
      `낭비된 AI 비용을 낚으러 가서 ${score}어치를 건졌어요. 깜짝 청구서는 놓쳤습니다.`,
    alerts: (score: string) => `재무팀이 눈치채기 전에 AI 비용 급증을 ${score}어치 때려잡았어요.`,
    bumper: (score: string) =>
      `범퍼카로 AI 청구서 ${score}어치를 들이받았어요. 아직 보험 청구는 없습니다.`,
    'data-sources': (score: string) =>
      `무면허 데이터 배관공으로 일해서 ${score} 아꼈어요. 바닥이 미끄러우니 조심하세요.`,
    datasets: (score: string) =>
      `좋은 예시를 상자에 채워 ${score} 아꼈어요. 이삿짐센터 연락 기다립니다.`,
    evaluations: (score: string) =>
      `시간에 쫓기며 AI 답변을 심사해 ${score} 아꼈어요. 로봇들이 항소 중입니다.`,
    experiments: (score: string) =>
      `레이스 중에 AI 모델을 갈아타서 ${score} 아꼈어요. 정비팀이 월급을 올려 달래요.`,
    gateway: (score: string) =>
      `블래스터로 AI 청구서에서 ${score}어치를 쏴 떨어뜨렸어요. 시비는 청구서가 먼저 걸었습니다.`,
    ghost: (score: string) =>
      `AI 예산에 붙은 유령을 잡아 ${score} 아꼈어요. 이제 어떤 청구서도 안 무서워요.`,
    improvements: (score: string) =>
      `예산 새는 곳을 망치로 때려 ${score} 아꼈어요. 배관공한테는 비밀이에요.`,
    pricing: (score: string) => `핀볼로 ${score} 아끼고 예산 계획이라고 불렀어요.`,
    river: (score: string) =>
      `로켓 단 수달과 함께 AI 토큰 ${score}개를 측정했어요. 일은 거의 수달이 했습니다.`,
    roi: (score: string) =>
      `몸값 비싼 AI 에이전트를 시소에서 걷어차 ${score} 아꼈어요. 인사팀이 좀 보자네요.`,
    toolkit: (score: string) =>
      `AI 에이전트에게 도구를 던져 ${score} 아꼈어요. 고맙다고 하더라고요.`,
    topics: (score: string) =>
      `AI 질문을 과일처럼 썰어 ${score} 아꼈어요. 불만은 스팸만 있었습니다.`,
    wreck: (score: string) =>
      `비용 벌레에게 철구를 휘둘러 ${score} 아꼈어요. 벌레들이 자초한 일이에요.`,
  },
  title: (score: string, game: string) => `${game} ${score}`,
  challenge: '넘을 수 있나요?',
  star: '스타 주기',
  starNow: '이제 스타도!',
  share: {
    button: '공유',
    menu: '점수 공유하기',
    copy: '메시지 복사',
    more: '다른 앱',
    copied: '복사됨',
    notCopied: '복사하지 못했어요',
    message: {
      x: (brag: string) => `${brag} 제 점수를 넘어 보세요:`,
      linkedin: (brag: string) =>
        `커리어 소식을 전합니다. ${brag}\n\n브라우저 게임이긴 하지만 이력서에 쓸 겁니다. 제 점수를 넘을 수 있으세요?`,
      reddit: (brag: string) => `${brag} 이 브라우저 게임에서 제 점수를 넘을 분 계신가요?`,
      whatsapp: (brag: string) => `${brag} 제 점수는 못 넘을걸요 😏`,
      telegram: (brag: string) => `🕹️ ${brag} 이제 당신 차례예요.`,
    },
  },
}

export default words
