import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'スタート',
  racing: 'レース中…',
  dataset: (v: number) => `データセット v${v}`,
  pinned: (v: number) => `データセット V${v} · 固定中`,
  baseline: 'ベースライン',
  ci: 'CI',
  pass: '合格',
  fail: '不合格',
  wait: '...',
  finish: 'ゴール',
  off: '各車、一斉にスタート。',
  pin: (v: number) => `データセットv${v}を固定しました。「スタート」で実行します。`,
  wins: (name: string, q: string, c: string) => `${name}の勝ち：${q}、${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `CI合格：1位はベースライン${b}を超えました。`
      : `CI不合格：1位はベースライン${b}に届きません。`,
  first: (name: string) => `${name}が最速。でも速さは採点対象外です。`,
}

export default words
