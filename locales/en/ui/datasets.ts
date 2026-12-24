/** Words of components/features/scenes/datasets.tsx. */
const words = {
  add: 'Add from traffic',
  save: 'Save version',
  pin: 'Pin for experiment',
  draft: 'DRAFT',
  pinnedLabel: 'PINNED',
  prod: 'PROD',
  shelf: 'SAVED VERSIONS',
  packing: 'Real traffic. Packing it.',
  adding: (v: number) => `Four production traces on their way into the v${v} draft.`,
  added: (v: number, n: string) => `The v${v} draft now holds ${n} items.`,
  nothing: 'Nothing new to save yet.',
  saved: (v: number, n: string) => `Saved v${v} with ${n} items.`,
  savedStatus: (v: number, n: string, next: number) =>
    `Saved v${v} with ${n} items. Next change becomes v${next}.`,
  pinned: (v: number, n: string) => `v${v} · ${n} items · pinned`,
  pinnedStatus: (v: number, n: string) =>
    `v${v} with ${n} items is pinned. Experiments now run on exactly this version.`,
}

export default words
