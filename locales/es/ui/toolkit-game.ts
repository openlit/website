import type en from '../../en/ui/toolkit-game'

/** Same shape as locales/en/ui/toolkit-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Lanza Herramientas. Arriba y abajo eligen estante, Espacio lanza, izquierda cambia, derecha publica, Escape sale.',
  lives: 'vidas',
  hint: 'Haz clic en un estante para lanzar, o usa ↑ ↓ y Espacio',
  hintTouch: 'Toca un estante para lanzar tu herramienta',
  goal: 'Dale a cada agente la herramienta que pide antes de que llegue al banco. Toca las herramientas para cambiarlas.',
  over: '¡Los agentes llegaron al banco!',
  brag: (score: string) =>
    `Les lancé herramientas a unos agentes de IA y ahorré ${score}. Me dieron las gracias.`,
  hand: 'EN MANO',
  swap: '⇅ CAMBIAR',
  publish: 'PUBLICAR',
  published: (v: string) => `¡${v} llegó a todos!`,
  ready: 'Publicar está listo: todos reciben sus herramientas a la vez',
  four: 'Una cuarta herramienta: servidores MCP',
  two: 'Los agentes grandes necesitan dos herramientas',
  fast: 'Algunos agentes tienen prisa',
  reached: '¡Demasiado tarde!',
}

export default words
