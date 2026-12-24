import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: '开跑',
  racing: '比赛中……',
  dataset: (v: number) => `数据集 v${v}`,
  pinned: (v: number) => `数据集 V${v} · 已固定`,
  baseline: '基线',
  ci: 'CI',
  pass: '通过',
  fail: '失败',
  wait: '...',
  finish: '终点',
  off: '比赛开始。',
  pin: (v: number) => `已固定数据集 v${v}，按“开跑”运行。`,
  wins: (name: string, q: string, c: string) => `${name} 胜出：${q}，花 ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok ? `CI 通过：胜者高于 ${b} 基线。` : `CI 失败：胜者低于 ${b} 基线。`,
  first: (name: string) => `${name} 最先冲线，但快不等于好。`,
}

export default words
