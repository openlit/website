import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'Đua',
  dataset: (v: number) => `Bộ dữ liệu v${v}`,
  pinned: (v: number) => `BỘ DỮ LIỆU V${v} · ĐÃ GHIM`,
  play: '▶ CHƠI',
  playLabel: 'Chơi Đua Model, trò chơi của trang Experiments',
  ci: 'CI',
  pass: 'ĐẠT',
  fail: 'TRƯỢT',
  pin: (v: number) => `Đã ghim bộ dữ liệu v${v}. Bấm Đua để chạy.`,
  wins: (name: string, q: string, c: string) => `${name} thắng: ${q}, giá ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok ? `CI đạt: model thắng vượt mốc ${b}.` : `CI trượt: model thắng còn dưới mốc ${b}.`,
}

export default words
