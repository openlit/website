import type en from '../../en/ui/roi-monitor'
import { numbers } from 'lib/i18n/numbers'

const n = numbers('es')

/** Same shape as locales/en/ui/roi-monitor.ts. */
const words: typeof en = {
  channels: { Trace: 'Traza', Spend: 'Gasto', ROI: 'ROI' },
  ch: 'CN',
  channelList: 'Canal del monitor',
  readsFrom: 'Lee desde',
  request: 'solicitud',
  ask: '“¿y mi reembolso?”',
  kinds: ['LLM', 'almacén', 'herramienta', 'agente'],
  metas: [
    '',
    `812 tok · ${n.usd(0.0031, 4)}`,
    `6 docs · ${n.ms(42)}`,
    n.ms(120),
    n.usd(0.0002, 4),
    `${n.compact(1100)} tok · ${n.usd(0.004, 4)}`,
  ],
  byProvider: 'GASTO POR PROVEEDOR · ESTE MES',
  whereToSave: 'DÓNDE AHORRAR',
  perMonth: '/MES',
  fixes: [
    ['gpt-4o → gpt-4o-mini en preguntas de sí/no', n.per(n.usdSigned(-2140), 'mo')],
    ['cachear consultas a kb.refunds', n.per(n.usdSigned(-1320), 'mo')],
    [`acortar system prompt de ${n.compact(8000)} tokens`, n.per(n.usdSigned(-850), 'mo')],
  ],
  stats: [
    { label: 'COSTO SIN IA', note: 'al mes, a mano' },
    { label: 'COSTO CON IA', note: `${n.usd(12_840)} IA + revisión` },
    { label: 'ROI', note: 'ahorro ÷ gasto en IA' },
  ],
  weeks: 'SIN IA VS CON IA · 12 SEM',
  before: 'SIN IA',
  withAi: 'CON IA',
  byAgent: 'ROI POR AGENTE',
  saved: 'AHORRO DE ESTE MES:',
  agents: '3 agentes',
}

export default words
