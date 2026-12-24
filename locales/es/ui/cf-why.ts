import type en from '../../en/ui/cf-why'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('es')

/** Same shape as locales/en/ui/cf-why.ts. */
const words: typeof en = {
  lead: 'Todo lo necesario para',
  phrases: [
    'ver cuánto cuesta tu IA',
    'demostrar lo que vale',
    'recortar lo que no',
    'ponerle precio a cada ejecución',
  ],
  without: 'Sin OpenLIT',
  withoutBody:
    'Ya ves lo que cuesta cada modelo. Lo que nadie sabe decir es qué ha aportado, así que cada revisión de presupuesto se decide por intuición.',
  withSide: 'Con OpenLIT',
  withBody:
    'El costo de cada agente frente a lo que entrega: tickets cerrados, horas ahorradas, errores detectados. ROI por agente, en cifras que finanzas acepta.',
  channel: '#ai-budget · esta semana',
  unread: (n: number) => `${n} sin leer`,
  withoutList: 'Preguntas sin OpenLIT',
  withList: 'Valor con OpenLIT',
  alerts: [
    {
      tag: 'FIN',
      title: `“¿Qué obtuvimos por los ${n.usdCompact(48_000)} del mes pasado?”`,
      sub: 'Finanzas, en #ai-budget',
    },
    {
      tag: 'P1',
      title: `support-bot: ${n.usdCompact(14_000)} de gasto, valor desconocido`,
      sub: 'Los dashboards muestran tokens, no resultados.',
    },
    {
      tag: 'CFO',
      title: '“¿Renovamos el presupuesto de IA?”',
      sub: 'Dirección, en #planning',
    },
    {
      tag: 'P2',
      title: '3 agentes, mismo costo: ¿cuál es rentable?',
      sub: 'El uso se mide. El retorno, no.',
    },
    {
      tag: 'FIN',
      title: '“Recorten el 30% del gasto en IA. ¿Qué 30%?”',
      sub: 'Finanzas, en #ai-budget',
    },
    {
      tag: 'OPS',
      title: '“¿El agente le ahorra tiempo a alguien?”',
      sub: 'Responsable de soporte, en #ai-budget',
    },
  ],
  saves: [
    {
      what: `${n.int(3120)} tickets resueltos`,
      where: `support-bot · ${n.usdCompact(4100)} de gasto`,
      amount: '4.8× ROI',
    },
    {
      what: '410 horas de analista ahorradas',
      where: `rag-search · ${n.usdCompact(3600)} de gasto`,
      amount: '3.1× ROI',
    },
    {
      what: '96 errores detectados antes de publicar',
      where: `code-review · ${n.usdCompact(5100)} de gasto`,
      amount: '2.0× ROI',
    },
    {
      what: 'Modelo más barato, mismas respuestas',
      where: 'triage · detectado por OpenLIT',
      amount: n.per(n.usdSigned(-680), 'mo'),
    },
  ],
  wins: [
    { lead: 'Aportados', money: true, base: 9840, step: 31, tail: 'en valor hoy' },
    { lead: 'Con precio', money: false, base: 48210, step: 23, tail: 'ejecuciones hoy' },
    { lead: 'Detectados', money: true, base: 4310, step: 3, tail: 'al mes por recortar' },
  ],
}

export default words
