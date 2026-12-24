import type en from '../../en/ui/improvements'
import type { Numbers } from 'lib/i18n/numbers'

/** Same shape as locales/en/ui/improvements.ts. */
const words: typeof en = {
  pullNext: 'Arrancar la siguiente',
  pullAll: 'Arrancar todas',
  findMore: 'Buscar más',
  weeds: (n: Numbers) => [
    `Prompt: ${n.compact(8000)} tokens`,
    'Sin caché',
    'gpt-5 para FAQ',
    `${n.int(3)} reintentos`,
    'Historial largo',
    'Embed repetido',
    'Mucho texto',
    'Etiquetas caras',
  ],
  walking: (w: string) => `Voy al mayor ahorro: ${w}.`,
  pulled: (v: string) => `Arrancada. ${v}, comprobando...`,
  verified: (w: string, v: string) => `Comprobado: ${w}, ${v} menos al mes.`,
  found: (v: string) => `Encontré ${v} gastos inútiles más.`,
  full: 'No cabe más. Arranca antes algunas hierbas.',
  clean: 'Ya no se desperdicia nada. ¿Busco más?',
  saved: 'AHORRO',
  next: 'PRÓXIMO',
  none: 'NADA',
  checking: 'COMPROBANDO',
  verifiedTag: 'VERIFICADO',
}

export default words
