import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `${s}を接続`,
  signals: ['トレース', 'メトリクス', 'ログ'],
  copies: '作成したコピー',
  connected: '接続済み',
  zero: 'コピー +0',
  reading: (s: string) => `${s}をそのまま読み取り中。コピーはなし。`,
  readingStatus: (s: string, n: number) =>
    `${s}を接続し、保存場所から直接読み取っています。4つのうち${n}つを接続済み。作成したコピー：0。`,
  closed: (s: string, n: number) =>
    `${s}を切断しました。4つのうち${n}つを接続済み。作成したコピー：0。`,
  closedSay: (s: string) => `${s}のバルブを閉めました。`,
}

export default words
