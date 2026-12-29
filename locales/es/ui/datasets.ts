import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'Añadir tráfico',
  save: 'Guardar versión',
  pin: 'Fijar para experimento',
  packing: 'Tráfico real. Lo empaqueto.',
  cracked: 'Uno agrietado. A la basura.',
  added: (v: number, n: string) => `El borrador v${v} ya tiene ${n} elementos.`,
  saved: (v: number, n: string) => `v${v} guardada con ${n} elementos.`,
  savedStatus: (v: number, n: string, next: number) =>
    `v${v} guardada con ${n} elementos. El próximo cambio será la v${next}.`,
  pinned: (v: number, n: string) => `v${v} · ${n} elementos · fijada`,
  pinnedStatus: (v: number, n: string) =>
    `La v${v}, con ${n} elementos, está fijada. Los experimentos usan ahora exactamente esta versión.`,
  play: '▶ JUGAR',
  playLabel: 'Jugar a A Empacar, el juego de Datasets',
}

export default words
