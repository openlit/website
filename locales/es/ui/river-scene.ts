import type en from '../../en/ui/river-scene'
import { numbers } from 'lib/i18n/numbers'
import { pct, type Bill } from '../../en/ui/river-scene'

const n = numbers('es')

/** Same shape as locales/en/ui/river-scene.ts. */
const words: typeof en = {
  play: 'JUGAR',
  playLabel: 'Jugar al juego del río de OpenLIT',
  lanes: { gateway: 'GATEWAY', sdk: 'SDK', source: 'DATOS' },
  pairs: [
    { before: 'gpt-4o', after: 'en caché', figure: n.usd(0, 4) },
    { before: 'claude-sonnet', after: 'más barato', figure: '−75%' },
    { before: 'gpt-4o', after: 'valor', figure: n.usdSigned(2.4, 2) },
    { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
    { before: `prompt ${n.compact(8000)} tokens`, after: 'mejora', figure: 'prompt −66%' },
  ],
  say: {
    bot: ['Uf. Otra factura.', `¿Quién llamó ${n.int(9000)} veces a gpt-4o?`],
    laptop: ['Sin trazas. Sin pistas.', '¿Vale la pena todo esto?'],
    flag: ['¡Presupuesto a salvo!', '¡Yuju!'],
    otter: ['Usamos OpenLIT.', '¡Mismas respuestas, menos gasto!'],
  },
  talk: [
    (b: Bill) => `¿¡${n.usd(b.before, 2)} de factura de IA!?`,
    (b: Bill) => `¡Yuju! La nuestra: ${n.usd(b.after, 2)}`,
    () => '¿Qué agente gastó todo eso?',
    (b: Bill) => `¡${pct(b)}% menos! ROI ${n.dec(b.before / b.after, 1)}x`,
    () => 'Ni idea de qué llamadas valen la pena.',
    () => '¡OpenLIT halló un modelo más barato!',
    () => `Prompt de ${n.compact(8000)} tokens. Otra vez.`,
    () => 'Mismas respuestas. ¡Mucho menos gasto!',
  ],
}

export default words
