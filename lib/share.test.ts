import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import type game from '../locales/en/ui/game.ts'
import { LOCALES } from './i18n/config.ts'
import { shareLink, type Place } from './share.ts'

const URL_SHARED = 'https://openlit.io/features/alerts'
const SCORE = '$1,234,567'
const GAMES = readdirSync('locales/en/ui').filter((f) => f.endsWith('-game.ts'))

/** As X counts: 23 for a link, 2 for a wide character or an emoji, 1 for the rest. */
const xLength = (text: string) =>
  [...text].reduce(
    (n, c) => n + (/[\u0000-\u10ff\u2000-\u200d\u2010-\u201f\u2032-\u2037]/.test(c) ? 1 : 2),
    24
  )

test('every game has a message with its score for every place, in every language', async () => {
  assert.ok(GAMES.length)
  for (const locale of LOCALES) {
    const { default: shared } = (await import(`../locales/${locale}/ui/game.ts`)) as {
      default: typeof game
    }
    for (const file of GAMES) {
      const { default: words } = await import(`../locales/${locale}/ui/${file}`)
      const brag: string = words.brag(SCORE)
      for (const [place, message] of Object.entries(shared.share.message)) {
        const text = message(brag)
        assert.ok(text.includes(SCORE), `${locale} ${file} ${place}: no score`)
        const link = new URL(shareLink(place as Place, text, URL_SHARED))
        const sent = [...link.searchParams.values()].join('\n')
        assert.ok(sent.includes(text) && sent.includes(URL_SHARED), `${locale} ${file} ${place}`)
      }
      const post = xLength(shared.share.message.x(brag))
      assert.ok(post <= 280, `${locale} ${file}: ${post} is too long for X`)
      assert.ok(shared.share.message.reddit(brag).length <= 300, `${locale} ${file}: Reddit title`)
    }
  }
})
