import type en from '../../en/ui/levels-scene'

/** Same shape as locales/en/ui/levels-scene.ts. */
const words: typeof en = {
  levels: ['Autoalojado', 'Free', 'Pro', 'Max', 'Enterprise'],
  say: [
    'Autoalojado: gratis en mis servidores.',
    (zero: string) => `Free: ${zero} para empezar.`,
    'Pro: más espacio para crecer.',
    'Max: el mayor margen.',
    'Enterprise: ¡toda la empresa!',
  ],
  tracks: (n: string) => `${n} tokens/mes`,
  play: '▶ JUGAR',
  playLabel: 'Jugar al Pinball de planes, el juego de la página de precios',
}

export default words
