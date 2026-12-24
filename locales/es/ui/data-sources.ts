import type en from '../../en/ui/data-sources'

/** Same shape as locales/en/ui/data-sources.ts. */
const words: typeof en = {
  connect: (s: string) => `Conectar ${s}`,
  signals: ['TRAZAS', 'MÉTRICAS', 'LOGS'],
  copies: 'COPIAS',
  connected: 'CONECTADOS',
  zero: '+0 copias',
  reading: (s: string) => `Leo ${s} donde está. Sin copias.`,
  readingStatus: (s: string, n: number) =>
    `${s} conectado y leído donde está. ${n} de 4 almacenes conectados. Copias hechas: 0.`,
  closed: (s: string, n: number) =>
    `${s} desconectado. ${n} de 4 almacenes conectados. Copias hechas: 0.`,
  closedSay: (s: string) => `Válvula de ${s} cerrada.`,
}

export default words
