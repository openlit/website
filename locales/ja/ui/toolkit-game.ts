import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'OpenLIT ツール投げ。上下で棚を選び、スペースで投げ、左で持ち替え、右で公開、Escape で終了します。',
  lives: 'ライフ',
  hint: '棚をクリックして投げる。↑ ↓ とスペースでも',
  hintTouch: '棚をタップしてツールを投げる',
  goal: '作業台に着く前に、欲しがっているツールを渡そう。ツールをタップで持ち替え。',
  over: 'エージェントが作業台に着いた！',
  brag: (score: string) =>
    `AIエージェントに道具を投げつけて${score}節約しました。お礼を言われました。`,
  hand: '手の中',
  swap: '⇅ 交換',
  publish: '公開',
  published: (v: string) => `${v} が全員に届いた！`,
  ready: '公開できます：全員に一度にツールが届く',
  four: '4つ目のツール：MCPサーバー',
  two: '大きいエージェントはツールが2つ必要',
  fast: '急いでいるエージェントがいる',
  reached: '遅かった！',
}

export default words
