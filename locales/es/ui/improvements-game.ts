import type en from '../../en/ui/improvements-game'

/** Same shape as locales/en/ui/improvements-game.ts. */
const words: typeof en = {
  name: 'Patrulla de fugas de OpenLIT. Flechas para moverte, Espacio para martillar, Escape para salir.',
  fixed: 'fugas arregladas',
  hint: 'Mueve el ratón y mantén pulsado para martillar. O flechas y Espacio',
  hintTouch: 'Arrastra hasta una fuga y mantén pulsado',
  goal: 'Cada fuga es dinero perdido. Tapa primero la más cara para subir el multiplicador. Que no se vacíe el tanque.',
  over: '¡El tanque se vació!',
  brag: (score: string) =>
    `Ahorré ${score} tapando fugas del presupuesto a martillazos. No se lo digan al plomero.`,
  tank: 'PRESUPUESTO',
  next: 'LA MÁS CARA',
  undone: '¡Vuelve a gotear!',
  costliest: 'La etiqueta naranja es la fuga más cara. Tapa siempre esa para llegar a ×5',
  shaky: 'Algunos arreglos no aguantan. Dale otro golpe a la placa que tiemble',
}

export default words
