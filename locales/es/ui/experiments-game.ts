import type en from '../../en/ui/experiments-game'

/** Same shape as locales/en/ui/experiments-game.ts. */
const words: typeof en = {
  name: 'Carrera de Modelos de OpenLIT. Flechas izquierda y derecha para cambiar a un modelo menor o mayor, Escape para salir.',
  hint: 'Pasa por los tres modelos o usa ← → para cambiar',
  hintTouch: 'Toca un modelo para cambiar',
  goal: 'Elige el modelo para cada tramo: pequeño si es fácil, grande si es cuesta. Cambia justo en la línea para acelerar y ve por delante de la línea base.',
  over: '¡La línea base se escapó!',
  brag: (score: string) =>
    `Cambié de modelo de IA en plena carrera y ahorré ${score}. Los mecánicos piden un aumento.`,
  lead: 'ventaja',
  sizes: ['Pequeño', 'Mediano', 'Grande'],
  baseline: 'línea base',
  perfect: '¡Perfecto!',
  tooSmall: '¡Muy pequeño!',
  tooBig: '¡Muy grande, muy caro!',
  pass: '¡La CI pasa!',
  fail: '¡La CI falla!',
  grey: 'Tramo gris: fíjate en la cuesta',
}

export default words
