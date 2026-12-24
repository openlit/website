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
  start: '¡Toca para subir de nivel!',
  next: 'Subir de nivel',
  home: 'Volver a casa',
}

export default words
