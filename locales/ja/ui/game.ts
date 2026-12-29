import type en from '../../en/ui/game'

/** Same shape as locales/en/ui/game.ts. */
const words: typeof en = {
  wave: 'ウェーブ',
  saved: '節約',
  record: '新記録！',
  best: '自己ベスト',
  paused: '一時停止中',
  again: 'もう一度遊ぶ',
  resume: '続ける',
  exit: 'ゲームを終了',
  share: {
    button: 'シェア',
    menu: 'スコアをシェア',
    copy: 'メッセージをコピー',
    more: 'その他のアプリ',
    copied: 'コピーしました',
    notCopied: 'コピーできませんでした',
    message: {
      x: (brag: string) => `${brag}このスコアを超えてみて：`,
      linkedin: (brag: string) =>
        `キャリアに関するご報告です。${brag}\n\nブラウザゲームの話ですが、職務経歴書に書くつもりです。このスコアを超えられますか？`,
      reddit: (brag: string) => `${brag}このブラウザゲームで私のスコアを超えられる人はいますか？`,
      whatsapp: (brag: string) => `${brag}このスコアは超えられないと思うな 😏`,
      telegram: (brag: string) => `🕹️ ${brag}次はあなたの番です。`,
    },
  },
}

export default words
