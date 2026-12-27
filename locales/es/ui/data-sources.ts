import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `Conectar ${s}`,
  signals: ['TRAZAS', 'MÉTRICAS', 'LOGS'],
  copies: 'COPIAS',
  reading: (s: string) => `Leo ${s} donde está. Sin copias.`,
  readingStatus: (s: string) => `${s} conectado y leído donde está. Copias hechas: 0.`,
  play: '▶ JUGAR',
  playLabel: 'Jugar a Conecta Tubos, el juego de Fuentes de datos',
}

export default words
