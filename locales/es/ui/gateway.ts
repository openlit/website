import type en from '../../en/ui/gateway'

/** Same shape as locales/en/ui/gateway.ts. */
const words: typeof en = {
  send: 'Enviar llamada',
  again: 'Preguntar otra vez',
  takeDown: (p: string) => `Tumbar ${p}`,
  bringBack: (p: string) => `Recuperar ${p}`,
  isDown: (p: string) => `${p} se cayó.`,
  isUp: (p: string) => `${p} ha vuelto.`,
  spend: 'GASTO',
  saved: 'AHORRO',
  cache: 'CACHÉ',
  cached: (v: string) => `CACHÉ ${v}`,
  cacheHit: 'Está en caché. ¡Respuesta gratis!',
  refused: 'Presupuesto agotado. Llamada rechazada.',
  reset: 'Mes nuevo: el presupuesto se reinicia.',
  allDown: '¡Todos los proveedores están caídos!',
  fellBack: (from: string, to: string) => `${from} caído. Responde ${to}.`,
  another: 'Otra llamada...',
  play: '▶ JUGAR',
  playLabel: 'Jugar a Defensor del presupuesto',
}

export default words
