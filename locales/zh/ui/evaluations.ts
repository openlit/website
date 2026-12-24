import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['宽松', '适中', '严格'],
  next: '下一个回答',
  score: '相关性',
  passRate: '通过率',
  bar: '及格线',
  pass: '通过',
  fail: '不通过',
  answers: [
    '退款需要 5 到 7 天。',
    '在 设置 > 安全 里重置。',
    '门店早上 9 点开门。',
    '我猜可能是蓝色的？',
    '好的！给你写首关于猫的诗。',
    '订单周一发货。',
    '试试关机再开机。',
    '这个套餐含 3 个席位。',
    '大概去看看文档吧。',
    '支持，兼容 Python 3.12。',
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `得分 ${s}，及格线 ${bar}，${ok ? '通过' : '不通过'}。`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}：及格线 ${bar}，已存为 relevance v${v}。最近 ${n} 个回答通过 ${p} 个。`,
  barSay: (name: string, bar: string) => `${name}：及格线 ${bar}`,
}

export default words
