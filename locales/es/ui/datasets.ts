import type en from '../../en/ui/datasets'

/** Same shape as locales/en/ui/datasets.ts. */
const words: typeof en = {
  add: 'Añadir tráfico',
  save: 'Guardar versión',
  pin: 'Fijar para experimento',
  draft: 'BORRADOR',
  pinnedLabel: 'FIJADA',
  prod: 'PROD',
  shelf: 'VERSIONES GUARDADAS',
  packing: 'Tráfico real. Lo empaqueto.',
  adding: (v: number) => `Cuatro trazas de producción van camino del borrador v${v}.`,
  added: (v: number, n: string) => `El borrador v${v} ya tiene ${n} elementos.`,
  nothing: 'Aún no hay nada nuevo que guardar.',
  saved: (v: number, n: string) => `v${v} guardada con ${n} elementos.`,
  savedStatus: (v: number, n: string, next: number) =>
    `v${v} guardada con ${n} elementos. El próximo cambio será la v${next}.`,
  pinned: (v: number, n: string) => `v${v} · ${n} elementos · fijada`,
  pinnedStatus: (v: number, n: string) =>
    `La v${v}, con ${n} elementos, está fijada. Los experimentos usan ahora exactamente esta versión.`,
}

export default words
