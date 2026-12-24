import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  replay: 'Repetir ejecución',
  next: 'Paso siguiente',
  prev: 'Paso anterior',
  title: 'TRAZA · SUPPORT-AGENT',
  total: 'COSTO TOTAL',
  tok: (n: string) => `${n} tok`,
  replaying: (n: number, cost: string) => `Repitiendo la ejecución: ${n} pasos, ${cost} en total.`,
  step: (i: number, n: number, name: string, detail: string) =>
    `Paso ${i} de ${n}: ${name}, ${detail}.`,
}

export default words
