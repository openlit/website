import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  open: (t: string) => `Abrir ${t}`,
  topics: ['Reembolsos', 'Pedidos', 'Devoluciones', 'Para regalo', 'Acceso', 'Pagos'],
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · ${cost} c/u · ${fail} de fallos`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}. Aquí falla más que la media.` : `${line}.`,
  asks: [
    '¿Y mi reembolso?',
    '¿Dónde está mi pedido?',
    '¿Puedo devolverlo?',
    '¿Lo envuelven para regalo?',
  ],
  table: 'TEMAS',
  play: '▶ JUGAR',
  playLabel: 'Jugar a Corta Temas, el juego de Topics',
  hotTag: '¡OJO!',
}

export default words
