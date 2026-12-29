import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'Subir límite',
  lower: 'Bajar límite',
  spike: 'Provocar un pico',
  lineAt: (v: string) => `Límite de alerta: ${v} por hora.`,
  fired: (name: string, x: string) => `Alerta enviada a #ai-cost: ${name} gasta ${x}x lo normal.`,
  card: (x: string) => `${x}x lo normal`,
  firing: 'ACTIVA',
  alertAt: (v: string) => `ALERTA ${v}`,
  otterFire: 'Cruzó la línea. Un mensaje enviado.',
  otterDone: 'El gasto vuelve a lo normal.',
  otterCalm: 'El gasto está subiendo.',
  play: '▶ JUGAR',
  playLabel: 'Jugar a Aplasta Picos, el juego de Alertas',
}

export default words
