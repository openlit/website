import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'OpenLIT A Empacar. Las flechas eligen y mueven, Espacio recoge y coloca, Escape sale.',
  lives: 'vidas',
  hint: 'Arrastra ejemplos de la cinta a la caja',
  hintTouch: 'Arrastra ejemplos de la cinta a la caja',
  goal: 'Llena una fila o una columna para empacarla. No dejes caer uno bueno en la basura.',
  over: '¡Sin vidas!',
  brag: (score: string) =>
    `Ahorré ${score} empacando buenos ejemplos en una caja. Empresas de mudanzas, llámenme.`,
  version: (v: string) => `${v} guardada`,
  broken: 'Los agrietados son datos malos. Déjalos para la basura',
  sly: 'Los malos ahora parecen buenos. Busca la grieta',
  spoiled: '¡Datos malos!',
  lost: '¡Uno bueno perdido!',
}

export default words
