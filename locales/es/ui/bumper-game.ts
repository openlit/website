import type en from '../../en/ui/bumper-game'

/** Same shape as locales/en/ui/bumper-game.ts. */
const words: typeof en = {
  name: 'Autos de Choque de OpenLIT. Flechas izquierda y derecha para conducir, Espacio para acelerar, Escape para salir.',
  lives: 'vidas',
  hint: 'Mueve el ratón o usa ← →. Clic o Espacio para acelerar',
  hintTouch: 'Arrastra para conducir, toca para acelerar',
  goal: 'Las facturas vacían el presupuesto de su agente. Échalas para recuperarlo.',
  over: '¡Fin del juego!',
  brag: (score: string) =>
    `Saqué ${score} en facturas de IA de la pista a topetazos. El seguro aún no ha llamado.`,
  budget: 'presupuesto restante',
  overBudget: '¡Fuera de presupuesto!',
  big: 'Las grandes pesan mucho. ¡Embístelas acelerando!',
  late: 'Las rojas embisten. ¡Acelera de frente contra ellas!',
}

export default words
