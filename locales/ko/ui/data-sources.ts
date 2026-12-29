import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `${s} 연결`,
  signals: ['트레이스', '메트릭', '로그'],
  copies: '만든 복사본',
  reading: (s: string) => `${s} 데이터를 제자리에서 읽어요. 복사는 0건.`,
  readingStatus: (s: string) => `${s} 연결 완료, 제자리에서 읽는 중입니다. 만든 복사본: 0개.`,
  play: '▶ 플레이',
  playLabel: '데이터 소스 페이지 게임, 파이프 잇기 플레이',
}

export default words
