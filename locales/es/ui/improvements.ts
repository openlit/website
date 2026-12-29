import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  fix: (w: string) => `Arreglar: ${w}`,
  waste: (n: Numbers) => [
    `Prompt: ${n.compact(8000)} tokens`,
    'Sin caché',
    'gpt-5 para FAQ',
    `${n.int(3)} reintentos`,
    'Historial largo',
    'Embed repetido',
  ],
  fixed: (w: string, v: string) => `Arreglado: ${w}. Ahorra ${v} al mes.`,
  said: (w: string, v: string) => `${w}: ${v} de ahorro`,
  saved: 'AHORRO',
  play: '▶ JUGAR',
  playLabel: 'Jugar a Patrulla de fugas, el juego de Mejoras',
}

export default words
