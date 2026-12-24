import type en from '../../en/ui/experiments'

/** Same shape as locales/en/ui/experiments.ts. */
const words: typeof en = {
  race: 'Competir',
  racing: 'En carrera...',
  dataset: (v: number) => `Dataset v${v}`,
  pinned: (v: number) => `DATASET V${v} · FIJADO`,
  baseline: 'LÍNEA BASE',
  ci: 'CI',
  pass: 'PASA',
  fail: 'NO PASA',
  wait: '...',
  finish: 'META',
  off: '¡Y arrancan!',
  pin: (v: number) => `Dataset v${v} fijado. Pulsa Competir para lanzarlo.`,
  wins: (name: string, q: string, c: string) => `Gana ${name}: ${q} por ${c}`,
  gate: (ok: boolean, b: string): string =>
    ok
      ? `La CI pasa: el ganador supera la línea base del ${b}.`
      : `La CI falla: el ganador queda por debajo de la línea base del ${b}.`,
  first: (name: string) => `${name} llegó primero, pero la velocidad no puntúa.`,
}

export default words
