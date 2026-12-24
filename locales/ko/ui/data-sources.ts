import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `${s} 연결`,
  signals: ['트레이스', '메트릭', '로그'],
  copies: '만든 복사본',
  connected: '연결됨',
  zero: '복사 +0',
  reading: (s: string) => `${s} 데이터를 제자리에서 읽어요. 복사는 0건.`,
  readingStatus: (s: string, n: number) =>
    `${s} 연결 완료, 제자리에서 읽는 중입니다. 저장소 4개 중 ${n}개 연결됨. 만든 복사본: 0개.`,
  closed: (s: string, n: number) =>
    `${s} 연결을 해제했습니다. 저장소 4개 중 ${n}개 연결됨. 만든 복사본: 0개.`,
  closedSay: (s: string) => `${s} 밸브를 잠갔어요.`,
}

export default words
