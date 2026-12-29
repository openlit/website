import type en from '../../en/ui/alerts-game'

/** Same shape as locales/en/ui/alerts-game.ts. */
const words: typeof en = {
  name: 'Aplasta Picos de OpenLIT. Flechas izquierda y derecha para moverte, Espacio para golpear, Escape para salir.',
  lives: 'vidas',
  hint: 'Haz clic en una barra cuando se ponga roja, o usa ← → y Espacio',
  hintTouch: 'Toca una barra cuando se ponga roja',
  goal: 'Rojo significa que el gasto pasó la línea de alerta. Golpéala antes de que llegue arriba.',
  over: '¡Adiós presupuesto!',
  brag: (score: string) =>
    `Aplasté ${score} en picos de gasto de IA antes de que finanzas se diera cuenta.`,
  missed: '¡Tarde!',
  false: '¡Falsa alarma!',
  close: 'Algunas solo se acercan. Espera al rojo',
  hats: 'Las que llevan casco necesitan dos golpes',
  rush: '¡Bonus! Golpéalo todo',
  alert: 'ALERTA',
}

export default words
