import type en from '../../en/ui/gateway-game'

/** Same shape as locales/en/ui/gateway-game.ts. */
const words: typeof en = {
  name: 'Defensor del presupuesto de OpenLIT. Flechas para moverte, Espacio para disparar y Escape para salir.',
  tokens: 'tokens enrutados',
  overspent: 'Gasto de más',
  hint: 'Flechas: mover. Espacio: disparar',
  hintTouch: 'Arrastra para moverte',
  goal: 'Dispara a las llamadas que caen para bajar su costo. Las que caen a precio completo se comen tu presupuesto.',
  over: '¡Sin presupuesto!',
  brag: (score: string) => `Le quité ${score} a una factura de IA a disparos. Empezó ella.`,
  huge: 'PROMPT GIGANTE',
  down: (p: string) => `¡${p} se cayó! Atrapa el respaldo.`,
  up: (p: string) => `${p} ya funciona.`,
  hugeComes: '¡Viene un prompt gigante!',
  free: 'Gratis',
  blocked: 'Bloqueada',
  powers: {
    cache: 'Caché',
    fallback: 'Respaldo',
    routing: 'Buena ruta',
    cap: 'Tope de gasto',
  },
  got: {
    cache: 'Caché: las repetidas, gratis',
    fallback: 'Respaldo: llamadas desviadas',
    routing: 'Buena ruta: disparo triple',
    cap: 'Tope de gasto: bloquea 3 fallos',
  },
}

export default words
