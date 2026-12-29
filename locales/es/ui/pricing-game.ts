import type en from '../../en/ui/pricing-game'

/** Same shape as locales/en/ui/pricing-game.ts. */
const words: typeof en = {
  name: 'Pinball de planes de OpenLIT. Las flechas izquierda y derecha mueven las palas, Espacio mueve las dos y Escape sale.',
  balls: 'bolas restantes',
  hint: 'Pulsa ← y → para golpear, o haz clic a cada lado',
  hintTouch: 'Toca a la izquierda o a la derecha para golpear',
  goal: 'Cada golpe registra tokens. Llena el plan y dispara por la puerta hacia el siguiente.',
  over: '¡Sin bolas!',
  brag: (score: string) =>
    `Ahorré ${score} jugando al pinball y lo llamé planificar el presupuesto.`,
  open: '¡PUERTA ABIERTA!',
  shoot: 'Dispara por la puerta para subir de plan',
  top: '¡El último piso! Llénalo para el premio gordo',
  jackpot: '¡PREMIO GORDO!',
  again: '¡BOLA SALVADA!',
}

export default words
