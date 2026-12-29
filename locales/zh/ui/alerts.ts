import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: '抬高警戒线',
  lower: '降低警戒线',
  spike: '制造一次飙升',
  lineAt: (v: string) => `警戒线调到每小时 ${v}。`,
  fired: (name: string, x: string) => `已发到 #ai-cost：${name} 的花费是平时的 ${x} 倍。`,
  card: (x: string) => `平时的 ${x} 倍`,
  firing: '告警中',
  alertAt: (v: string) => `告警 ${v}`,
  otterFire: '越过告警线，已发 1 条消息。',
  otterDone: '花费恢复正常。',
  otterCalm: '花费在往上涨。',
  play: '▶ 开始',
  playLabel: '玩“敲尖峰”，告警页面的小游戏',
}

export default words
