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
  play: '▶ 开始',
  playLabel: '玩“你来当评委”，评估小游戏',
  stamped: (s: string, ok: boolean, bar: string) =>
    `得分 ${s}，及格线 ${bar}，${ok ? '通过' : '不通过'}。`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}：及格线 ${bar}，已存为 relevance v${v}。最近 ${n} 个回答通过 ${p} 个。`,
}

export default words
