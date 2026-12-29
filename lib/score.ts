import { localePath, type Locale } from './i18n/config'
import { numbers } from './i18n/numbers'

/* The games, and the address a shared score has: /play/<game>/<score>. */

/** Each game by the name of its words (locales/en/ui/<name>-game.ts), and the page it's on. */
export const GAME_PAGES = {
  about: '/about-us',
  alerts: '/features/alerts',
  bumper: '/features/dashboards',
  'data-sources': '/features/data-sources',
  datasets: '/features/datasets',
  evaluations: '/features/evaluations',
  experiments: '/features/experiments',
  gateway: '/features/gateway',
  ghost: '/features/explore',
  improvements: '/features/improvements',
  pricing: '/pricing',
  river: '/',
  roi: '/features/roi',
  toolkit: '/features/toolkit',
  topics: '/features/topics',
  wreck: '/features/ai-assistant',
} as const
export type GameName = keyof typeof GAME_PAGES

/** A score as the game shows it: tokens in the river, cents in the Gateway, dollars elsewhere. */
export function scoreText(locale: Locale, game: GameName, score: number) {
  const fmt = numbers(locale)
  if (game === 'river') return fmt.int(score)
  return fmt.usd(score, game === 'gateway' ? 2 : 0)
}

/** The score's own address, whose link preview is a card with the score on it. */
export const scorePath = (locale: Locale, game: GameName, score: number) =>
  localePath(locale, `/play/${game}/${game === 'gateway' ? score.toFixed(2) : Math.round(score)}`)
