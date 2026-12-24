import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'Đua',
  racing: 'Đang đua...',
  dataset: (v: number) => `Bộ dữ liệu v${v}`,
  pinned: (v: number) => `BỘ DỮ LIỆU V${v} · ĐÃ GHIM`,
  baseline: 'MỐC CHUẨN',
  ci: 'CI',
  pass: 'ĐẠT',
  fail: 'TRƯỢT',
  wait: '...',
  finish: 'ĐÍCH',
  off: 'Xuất phát!',
  pin: (v: number) => `Đã ghim bộ dữ liệu v${v}. Bấm Đua để chạy.`,
  wins: (name: string, q: string, c: string) => `${name} thắng: ${q}, giá ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok ? `CI đạt: model thắng vượt mốc ${b}.` : `CI trượt: model thắng còn dưới mốc ${b}.`,
  first: (name: string) => `${name} về đích trước, nhưng tốc độ không phải là điểm số.`,
}

export default words
