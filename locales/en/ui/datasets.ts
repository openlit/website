/** Words of components/features/scenes/datasets.tsx. */
const words = {
  add: 'Add from traffic',
  save: 'Save version',
  pin: 'Pin for experiment',
  packing: 'Real traffic. Packing it.',
  cracked: 'A cracked one. That’s for the bin.',
  added: (v: number, n: string) => `The v${v} draft now holds ${n} items.`,
  saved: (v: number, n: string) => `Saved v${v} with ${n} items.`,
  savedStatus: (v: number, n: string, next: number) =>
    `Saved v${v} with ${n} items. Next change becomes v${next}.`,
  pinned: (v: number, n: string) => `v${v} · ${n} items · pinned`,
  pinnedStatus: (v: number, n: string) =>
    `v${v} with ${n} items is pinned. Experiments now run on exactly this version.`,
  play: '▶ PLAY',
  playLabel: 'Play Pack It, the Datasets game',
}

export default words
