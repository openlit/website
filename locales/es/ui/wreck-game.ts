import type en from '../../en/ui/wreck-game'

/** Same shape as locales/en/ui/wreck-game.ts. */
const words: typeof en = {
  name: 'Robot Demoledor de OpenLIT. Flechas izquierda y derecha para mover la grúa, Escape para salir.',
  armour: '¡Con casco! Dales más rápido o dos veces',
  flyers: '¡Voladores! Balancea más alto',
  hint: 'Mueve el ratón o usa ← →',
  hintTouch: 'Arrastra para balancear',
  goal: 'Balancea la bola. Aplasta los bichos de gasto antes de que se coman tu stack.',
  over: '¡Se comieron tu stack!',
  brag: (score: string) =>
    `Ahorré ${score} lanzando una bola de demolición contra los bichos del gasto. Se lo buscaron.`,
}

export default words
