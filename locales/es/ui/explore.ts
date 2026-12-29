import type en from '../../en/ui/explore'

/** Same shape as locales/en/ui/explore.ts. */
const words: typeof en = {
  play: '▶ JUGAR',
  playLabel: 'Jugar a Caza Fantasmas, el juego de Explorar',
  next: 'Sala siguiente',
  nextRun: 'Ejecución siguiente',
  kinds: { model: 'LLAMADA A MODELO', tool: 'LLAMADA A TOOL', retrieval: 'RECUPERACIÓN' },
  run: (agent: string) => `EJECUCIÓN ${agent}`,
  finds: [
    (share: string) => `Todo el historial, otra vez: ${share}`,
    (share: string) => `40 documentos por una pregunta: ${share}`,
    (share: string) => `La misma búsqueda, 9 veces: ${share}`,
  ],
  step: (i: number, n: number, kind: string, cost: string) =>
    `Paso ${i} de ${n}: ${kind}, ${cost}.`,
}

export default words
