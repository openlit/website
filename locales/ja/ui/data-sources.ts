import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `${s}を接続`,
  signals: ['トレース', 'メトリクス', 'ログ'],
  copies: '作成したコピー',
  reading: (s: string) => `${s}をそのまま読み取り中。コピーはなし。`,
  readingStatus: (s: string) =>
    `${s}を接続し、保存場所から直接読み取っています。作成したコピー：0。`,
  play: '▶ プレイ',
  playLabel: 'データソースのゲーム「パイプつなぎ」で遊ぶ',
}

export default words
