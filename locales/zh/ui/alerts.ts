import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: '抬高警戒线',
  lower: '降低警戒线',
  spike: '制造一次飙升',
  spikeSoon: '花费马上要飙升。',
  lineAt: (v: string) => `警戒线调到每小时 ${v}。`,
  fired: (x: string) => `已发到 #ai-cost：结账花费是平时的 ${x} 倍。`,
  card: (x: string) => `结账花费是平时的 ${x} 倍`,
  grouped: (v: string) => `超线 ${v} 次，只发 1 条`,
  resolved: '已恢复：花费回到线下。',
  firing: '告警中',
  ok: '已恢复',
  now: '刚刚',
  app: '应用',
  spend: '花费',
  line: '警戒线',
  alertAt: (v: string) => `告警 ${v}`,
  otterFire: '花费飙升，已发 1 条消息。',
  otterCalm: '回到线下了。',
}

export default words
