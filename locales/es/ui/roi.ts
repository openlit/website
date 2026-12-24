import type en from '../../en/ui/roi'

/** Same shape as locales/en/ui/roi.ts. */
const words: typeof en = {
  agents: ['Agente de soporte', 'Agente de reembolsos', 'Redactor', 'Checkout'],
  cost: 'COSTO',
  value: 'VALOR',
  roi: 'ROI',
  times: (r: string) => `${r}x`,
  on: (a: string, c: string, v: string) => `${a} · ${c} de costo · ${v} de valor`,
  off: (a: string) => `${a}: fuera de la balanza.`,
  empty: 'Pon un agente en la balanza.',
  cheer: '¡Vale la pena!',
  poor: 'Cuesta más de lo que aporta.',
}

export default words
