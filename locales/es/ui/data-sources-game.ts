import type en from '../../en/ui/data-sources-game'

/** Same shape as locales/en/ui/data-sources-game.ts. */
const words: typeof en = {
  name: 'OpenLIT Conecta Tubos. Las flechas eligen un tubo, Espacio lo gira, Escape sale.',
  lives: 'vidas',
  hint: 'Haz clic en un tubo para girarlo, o usa las flechas y Espacio',
  hintTouch: 'Toca un tubo para girarlo',
  goal: 'Lleva el almacén iluminado hasta OpenLIT antes de que se agote su barra. Pasa por las señales para ganar más.',
  over: '¡Demasiadas fugas!',
  brag: (score: string) =>
    `Ahorré ${score} como plomero de datos sin licencia. Cuidado con los charcos.`,
  joined: '¡Conectado!',
  spilled: '¡Fuga!',
  two: 'Ahora pueden esperar dos almacenes a la vez',
}

export default words
