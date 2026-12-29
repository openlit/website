import type en from '../../en/ui/ghost-game'

/** Same shape as locales/en/ui/ghost-game.ts. */
const words: typeof en = {
  name: 'Caza Fantasmas de OpenLIT. Flechas izquierda y derecha para girar el farol, Escape para salir.',
  big: '¡Los grandes se parten en dos!',
  shy: 'Los verdes esquivan. Ve a por ellos cuando se les cierren los ojos',
  coins: 'monedas',
  hint: 'Mueve el ratón o usa ← →',
  hintTouch: 'Arrastra para apuntar la luz',
  goal: 'Mantén la luz sobre un fantasma hasta que estalle. Que no se lleven tus monedas.',
  over: '¡Te desvalijaron!',
  brag: (score: string) =>
    `Cacé a los fantasmas de un presupuesto de IA y ahorré ${score}. Ya no me asusta ninguna factura.`,
}

export default words
