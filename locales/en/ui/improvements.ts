import type { Numbers } from 'lib/i18n/numbers'

/** Words of components/features/scenes/improvements.tsx. */
const words = {
  fix: (w: string) => `Fix: ${w}`,
  waste: (n: Numbers) => [
    `${n.compact(8000)}-token prompt`,
    'No cache',
    'gpt-5 for FAQs',
    `${n.int(3)} retries`,
    'Long chat history',
    'Same embed twice',
  ],
  fixed: (w: string, v: string) => `Fixed: ${w}. It saves ${v} a month.`,
  said: (w: string, v: string) => `${w} fixed: ${v} saved`,
  saved: 'SAVED',
  play: '▶ PLAY',
  playLabel: 'Play Leak Patrol, the Improvements game',
}

export default words
