import type en from '../../en/ui/topics'

/** Same shape as locales/en/ui/topics.ts. */
const words: typeof en = {
  drop: (v: string) => `Soltar ${v} solicitudes`,
  open: (t: string) => `Abrir ${t}`,
  topics: ['Reembolsos', 'Pedidos', 'Devoluciones', 'Para regalo'],
  dropped: (v: string) => `${v} solicitudes en el clasificador.`,
  detail: (t: string, share: string, cost: string, fail: string) =>
    `${t} · ${share} · ${cost} c/u · ${fail} de fallos`,
  said: (line: string, hot: boolean) =>
    hot ? `${line}. Aquí falla más que la media.` : `${line}.`,
  hotTag: '¡OJO!',
  sorter: 'CLASIFICADOR',
  requests: 'SOLICITUDES',
  avgFail: 'FALLO MEDIO',
}

export default words
