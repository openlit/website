import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 予算ディフェンダー。矢印キーで移動、スペースキーで発射、Escキーで終了します。',
  tokens: 'トークン処理',
  overspent: '超過支出',
  hint: '矢印で移動、スペースで発射',
  hintTouch: 'ドラッグで移動',
  goal: '落ちてくる呼び出しを撃ってコストを削減。定価のまま着地すると予算が減ります。',
  over: '予算オーバー！',
  brag: (score: string) =>
    `AIの請求書をブラスターで${score}分撃ち落としました。先に手を出したのは請求書です。`,
  huge: '巨大プロンプト',
  down: (p: string) => `${p}がダウン！フォールバックを取ろう。`,
  up: (p: string) => `${p}が復旧しました。`,
  hugeComes: '巨大プロンプト接近！',
  free: '無料',
  blocked: 'ブロック',
  powers: {
    cache: 'キャッシュ',
    fallback: 'フォールバック',
    routing: '賢い振り分け',
    cap: '予算上限',
  },
  got: {
    cache: 'キャッシュ：重複は無料',
    fallback: 'フォールバック：経路を変更',
    routing: '賢い振り分け：3連射',
    cap: '予算上限：次の3回をブロック',
  },
}

export default words
