import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['Flexible', 'Justo', 'Estricto'],
  next: 'Siguiente respuesta',
  score: 'RELEVANCIA',
  passRate: 'APROBADAS',
  bar: 'MÍNIMO',
  pass: 'PASA',
  fail: 'NO PASA',
  play: '▶ JUGAR',
  playLabel: 'Jugar a Tú Eres el Juez, el juego de Evaluaciones',
  stamped: (s: string, ok: boolean, bar: string) =>
    `Puntuación ${s}. ${ok ? 'Pasa' : 'No pasa'} con mínimo ${bar}.`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}: mínimo ${bar}. Guardado como relevance v${v}. Pasan ${p} de ${n} respuestas recientes.`,
}

export default words
