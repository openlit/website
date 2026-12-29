import type en from '../../en/ui/gateway'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: 'リクエストを送る',
  again: 'もう一度聞く',
  takeDown: (p: string) => `${p}を止める`,
  bringBack: (p: string) => `${p}を復旧`,
  isDown: (p: string) => `${p}が停止しました。`,
  isUp: (p: string) => `${p}が復旧しました。`,
  spend: '支出',
  saved: '節約',
  cache: 'CACHE',
  cached: (v: string) => `キャッシュ ${v}`,
  cacheHit: 'キャッシュにヒット。無料で回答！',
  refused: '予算の上限です。呼び出しを拒否しました。',
  reset: '月が替わり、予算がリセットされました。',
  allDown: '全プロバイダーが停止中です！',
  fellBack: (from: string, to: string) => `${from}が停止。${to}に切り替えました。`,
  another: '次の呼び出しです…',
  play: '▶ プレイ',
  playLabel: '「予算ディフェンダー」で遊ぶ',
}

export default words
