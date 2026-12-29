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
