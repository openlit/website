import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'Competir',
  dataset: (v: number) => `Dataset v${v}`,
  pinned: (v: number) => `DATASET V${v} · FIJADO`,
  play: '▶ JUGAR',
  playLabel: 'Jugar a Carrera de Modelos, el juego de Experimentos',
  ci: 'CI',
  pass: 'PASA',
  fail: 'NO PASA',
  pin: (v: number) => `Dataset v${v} fijado. Pulsa Competir para lanzarlo.`,
  wins: (name: string, q: string, c: string) => `Gana ${name}: ${q} por ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `La CI pasa: el ganador supera la línea base del ${b}.`
      : `La CI falla: el ganador queda por debajo de la línea base del ${b}.`,
}

export default words
