import { test } from 'node:test'
import assert from 'node:assert/strict'
import type game from '../locales/en/ui/game.ts'
import { LOCALES } from './i18n/config.ts'
import { GAME_PAGES, scorePath, type GameName } from './score.ts'
import { shareLink, type Place } from './share.ts'

const SCORE = '$1,234,567'
const GAMES = Object.keys(GAME_PAGES) as GameName[]

/** As X counts: 23 for a link, 2 for a wide character or an emoji, 1 for the rest. */
const xLength = (text: string) =>
  [...text].reduce(
    (n, c) => n + (/[\u0000-\u10ff\u2000-\u200d\u2010-\u201f\u2032-\u2037]/.test(c) ? 1 : 2),
    24
  )

test('every game has a message with its score for every place, in every language', async () => {
  for (const locale of LOCALES) {
    const { default: shared } = (await import(`../locales/${locale}/ui/game.ts`)) as {
      default: typeof game
    }
    for (const game of GAMES) {
      const url = `https://openlit.io${scorePath(locale, game, 1234567)}`
      const brag = shared.brag[game](SCORE)
      for (const [place, message] of Object.entries(shared.share.message)) {
        const text = message(brag)
        assert.ok(text.includes(SCORE), `${locale} ${game} ${place}: no score`)
        const link = new URL(shareLink(place as Place, text, url))
        const sent = [...link.searchParams.values()].join('\n')
        assert.ok(sent.includes(text) && sent.includes(url), `${locale} ${game} ${place}`)
      }
      const post = xLength(shared.share.message.x(brag))
      assert.ok(post <= 280, `${locale} ${game}: ${post} is too long for X`)
      assert.ok(shared.share.message.reddit(brag).length <= 300, `${locale} ${game}: Reddit title`)
    }
  }
})
