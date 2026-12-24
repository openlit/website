import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: '从流量添加',
  save: '保存版本',
  pin: '固定给实验',
  draft: '草稿',
  pinnedLabel: '已固定',
  prod: '生产',
  shelf: '已保存版本',
  packing: '真实流量，装箱中。',
  adding: (v: number) => `四条生产链路正在装入 v${v} 草稿。`,
  added: (v: number, n: string) => `v${v} 草稿现有 ${n} 条数据。`,
  nothing: '还没有新内容可保存。',
  saved: (v: number, n: string) => `已保存 v${v}，共 ${n} 条。`,
  savedStatus: (v: number, n: string, next: number) =>
    `已保存 v${v}，共 ${n} 条。下次改动就是 v${next}。`,
  pinned: (v: number, n: string) => `v${v} · ${n} 条 · 已固定`,
  pinnedStatus: (v: number, n: string) => `v${v}（${n} 条）已固定，实验只用这个版本。`,
}

export default words
