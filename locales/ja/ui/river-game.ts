import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'OpenLIT川下りゲーム。スペースキーでブースト、Escキーで終了します。',
  score: '計測したトークン',
  best: (n: string) => `自己ベスト ${n}`,
  rate: (n: number) => `計測 ×${n}`,
  cheaper: '次の呼び出しが割安',
  hint: 'スペースかタップでブースト',
  goal: 'コインを集めて、計測を増やし支出を減らそう。赤い呼び出しは飛び越えて。',
  collected: (n: string) => `テクニック：${n}`,
  over: '予算オーバー！',
  brag: (score: string) =>
    `ロケットを背負ったカワウソと、AIトークンを${score}個計測しました。働いたのはほぼカワウソです。`,
  paused: '一時停止中',
  again: 'もう一度遊ぶ',
  resume: '続ける',
  exit: 'ゲームを終了',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', '長い入力'],
  measure: ['トレース', '評価', 'トークン数', '呼び出し単価'],
  optimize: ['キャッシュ', '安いモデル', '短いプロンプト', '賢い振り分け'],
}

export default words
