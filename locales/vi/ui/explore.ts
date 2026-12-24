import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: 'Phát lại',
  next: 'Bước sau',
  prev: 'Bước trước',
  title: 'TRACE · LƯỢT CHẠY SUPPORT-AGENT',
  total: 'CHI PHÍ',
  tok: (n: string) => `${n} tok`,
  replaying: (n: number, cost: string) => `Đang phát lại lượt chạy: ${n} bước, tổng ${cost}.`,
  step: (i: number, n: number, name: string, detail: string) =>
    `Bước ${i}/${n}: ${name}, ${detail}.`,
}

export default words
