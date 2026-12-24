import type en from '../../en/ui/alerts'

/** Same shape as locales/en/ui/alerts.ts. */
const words: typeof en = {
  raise: 'Subir límite',
  lower: 'Bajar límite',
  spike: 'Provocar un pico',
  spikeSoon: 'Se acerca un pico de gasto.',
  lineAt: (v: string) => `Límite de alerta: ${v} por hora.`,
  fired: (x: string) => `Alerta enviada a #ai-cost: checkout gasta ${x}x lo normal.`,
  card: (x: string) => `checkout gasta ${x}x lo normal`,
  grouped: (v: string) => `${v} controles sobre el límite, 1 mensaje`,
  resolved: 'Resuelta: el gasto volvió a bajar del límite.',
  firing: 'ACTIVA',
  ok: 'RESUELTA',
  now: 'ahora',
  app: 'APP',
  spend: 'GASTO',
  line: 'LÍMITE',
  alertAt: (v: string) => `ALERTA ${v}`,
  otterFire: 'El gasto se disparó. Un mensaje enviado.',
  otterCalm: 'De nuevo bajo el límite.',
}

export default words
