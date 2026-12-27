import type en from '../../en/ui/gateway'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: '发送请求',
  again: '再问一次',
  takeDown: (p: string) => `让 ${p} 宕机`,
  bringBack: (p: string) => `恢复 ${p}`,
  isDown: (p: string) => `${p} 已宕机。`,
  isUp: (p: string) => `${p} 已恢复。`,
  spend: '花费',
  saved: '节省',
  cache: '缓存',
  cached: (v: string) => `缓存 ${v}`,
  cacheHit: '命中缓存，免费回答！',
  refused: '预算用完，请求被拒绝。',
  reset: '新的一月，预算已重置。',
  allDown: '所有供应商都宕机了！',
  fellBack: (from: string, to: string) => `${from} 宕机，已切到 ${to}。`,
  another: '又来一个请求……',
  play: '▶ 开始',
  playLabel: '玩“预算保卫战”小游戏',
}

export default words
