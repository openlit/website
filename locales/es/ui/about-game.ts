import type en from '../../en/ui/about-game'

/** Same shape as locales/en/ui/about-game.ts. */
const words: typeof en = {
  name: 'De pesca con OpenLIT. Las flechas izquierda y derecha guían el anzuelo, Espacio recoge el sedal y Escape sale.',
  lines: 'sedales restantes',
  hint: 'Mueve el ratón o usa ← → para guiar. Clic o Espacio para recoger',
  hintTouch: 'Arrastra para guiar el anzuelo',
  goal: 'Cada pez es una llamada de IA. Esquívalos al bajar y péscalos al subir. Los que brillan son gasto inútil.',
  over: '¡Sin sedales!',
  brag: (score: string) =>
    `Salí a pescar gasto de IA desperdiciado y saqué ${score}. La factura sorpresa se me escapó.`,
  deep: 'Ahora pesca todo lo que puedas. ¡Las facturas sorpresa rompen el sedal!',
  whale: 'Hay algo grande ahí abajo',
  snap: '¡SEDAL ROTO!',
}

export default words
