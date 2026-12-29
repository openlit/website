import type en from '../../en/ui/river-game'

/** Same shape as locales/en/ui/river-game.ts. */
const words: typeof en = {
  name: 'Juego del río de OpenLIT. Pulsa Espacio para impulsarte y Escape para salir.',
  score: 'tokens medidos',
  best: (n: string) => `Tu récord: ${n}`,
  rate: (n: number) => `Medición ×${n}`,
  cheaper: 'Próxima llamada, más barata',
  hint: 'Espacio o toca: impulso',
  goal: 'Atrapa monedas para medir más y gastar menos. Vuela sobre las llamadas rojas.',
  collected: (n: string) => `técnicas: ${n}`,
  over: '¡Sin presupuesto!',
  brag: (score: string) =>
    `Una nutria con cohetes y yo medimos ${score} tokens de IA. Casi todo lo hizo la nutria.`,
  paused: 'En pausa',
  again: 'Jugar otra vez',
  resume: 'Seguir',
  exit: 'Salir del juego',
  calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', 'prompt largo'],
  measure: ['Trazas', 'Evals', 'Uso de tokens', 'Costo/llamada'],
  optimize: ['En caché', 'Modelo barato', 'Prompt corto', 'Buena ruta'],
}

export default words
