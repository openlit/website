import type en from '../../en/ui/dashboards'

/** Same shape as locales/en/ui/dashboards.ts. */
const words: typeof en = {
  filters: ['Todos los agentes', 'support-agent', 'checkout'],
  change: 'Cambiar gráfico',
  spend: (days: string) => `GASTO EN IA · ${days.toUpperCase()}`,
  byAgent: 'GASTO POR AGENTE',
  tokens: (days: string) => `TOKENS · ${days.toUpperCase()}`,
  byModel: 'GASTO POR MODELO',
  peak: (v: string) => `PICO ${v}`,
  delta: (v: string) => `${v} VS SEM. PASADA`,
  says: [
    (p: string) => `El gasto baja un ${p} esta semana.`,
    (p: string) => `Soporte gasta un ${p} menos.`,
    (p: string) => `Checkout sube un ${p}. Mmm.`,
  ],
  showing: (f: string, spend: string, up: boolean, p: string) =>
    `Todas las pantallas muestran ahora ${f}: ${spend} esta semana, un ${p} ${up ? 'más' : 'menos'}.`,
  modes: ['barras verticales', 'barras horizontales', 'tabla'],
  newChart: 'Mismos números, otro gráfico.',
  changed: (mode: string) => `El gasto por agente se muestra ahora como ${mode}.`,
}

export default words
