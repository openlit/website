import type en from '../../en/ui/evaluations-game'

/** Same shape as locales/en/ui/evaluations-game.ts. */
const words: typeof en = {
  name: 'Tú Eres el Juez de OpenLIT. Flecha derecha aprueba una respuesta, flecha izquierda la rechaza, Escape para salir.',
  quality: 'calidad',
  hint: 'Haz clic en un lado o usa ← → para rechazar o aprobar',
  hintTouch: 'Desliza o toca: izquierda rechaza, derecha aprueba',
  goal: 'Aprueba las que cumplen todas las reglas del tablero. Rechaza el resto antes de que acabe el tiempo.',
  over: '¡La calidad llegó a cero!',
  brag: (score: string) =>
    `Juzgué respuestas de IA contrarreloj y ahorré ${score}. Los robots van a apelar.`,
  newRules: 'REGLAS NUEVAS',
  late: '¡Muy lento!',
  wasFine: '¡Esa estaba bien!',
  polite: 'Amable',
  topic: 'Viene al caso',
  source: 'Con fuente',
  cost: 'Bajo costo',
  not: {
    polite: '¡Grosera!',
    topic: '¡No viene al caso!',
    source: '¡Sin fuente!',
    cost: '¡Muy cara!',
  },
  tips: {
    polite: 'Las sonrisas pasan, los ceños no',
    topic: 'Viene al caso: los dos dibujos son iguales',
    source: 'La fuente es la etiqueta azul',
    cost: 'Bajo costo: una moneda, no tres',
  },
}

export default words
