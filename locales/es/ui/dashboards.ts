import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  play: '▶ JUGAR',
  playLabel: 'Jugar a Autos de Choque, el juego de Dashboards',
  filters: ['Todos los agentes', 'support-agent', 'checkout'],
  spend: (days: string) => `GASTO EN IA · ${days.toUpperCase()}`,
  tokens: (days: string) => `TOKENS · ${days.toUpperCase()}`,
  byModel: 'GASTO POR MODELO',
  says: [
    (p: string) => `El gasto baja un ${p} esta semana.`,
    (p: string) => `Soporte gasta un ${p} menos.`,
    (p: string) => `Checkout sube un ${p}. Mmm.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `Todos los gráficos muestran ahora ${f}: ${spend} esta semana, un ${p} ${up ? 'más' : 'menos'}.`,
}

export default words
