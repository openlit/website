import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['Agente de soporte', 'Agente de reembolsos', 'Redactor', 'Checkout'],
  cost: 'COSTO',
  value: 'VALOR',
  roi: 'ROI',
  times: (r: string) => `${r}x`,
  on: (a: string, c: string, v: string) => `${a} · ${c} de costo · ${v} de valor`,
  cheer: '¡Vale la pena!',
  poor: 'Cuesta más de lo que aporta.',
  play: '▶ JUGAR',
  playLabel: 'Jugar a Punto de equilibrio, el juego de ROI',
}

export default words
