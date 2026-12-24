import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: '트래픽에서 추가',
  save: '버전 저장',
  pin: '실험용으로 고정',
  draft: '초안',
  pinnedLabel: '고정됨',
  prod: '운영',
  shelf: '저장된 버전',
  packing: '실제 트래픽을 담는 중이에요.',
  adding: (v: number) => `운영 트레이스 4개를 v${v} 초안에 담고 있습니다.`,
  added: (v: number, n: string) => `v${v} 초안에 항목 ${n}개가 있습니다.`,
  nothing: '아직 새로 저장할 내용이 없어요.',
  saved: (v: number, n: string) => `v${v} 저장 완료, 항목 ${n}개.`,
  savedStatus: (v: number, n: string, next: number) =>
    `v${v} 저장 완료, 항목 ${n}개. 다음 변경은 v${next}에 담깁니다.`,
  pinned: (v: number, n: string) => `v${v} · ${n}개 · 고정됨`,
  pinnedStatus: (v: number, n: string) =>
    `항목 ${n}개가 담긴 v${v} 버전을 고정했습니다. 이제 실험은 정확히 이 버전으로 실행됩니다.`,
}

export default words
