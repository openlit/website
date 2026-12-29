import ar from '@/locales/ar/ui/game'
import en from '@/locales/en/ui/game'
import es from '@/locales/es/ui/game'
import ja from '@/locales/ja/ui/game'
import ko from '@/locales/ko/ui/game'
import ur from '@/locales/ur/ui/game'
import vi from '@/locales/vi/ui/game'
import zh from '@/locales/zh/ui/game'
import siteMetadata from '@/data/siteMetadata.js'
import { dirOf, LANG_TAG, localePath, OG_LOCALE, splitLocale } from './i18n/config'
import type { Assets } from './prebuilt'
import { GAME_PAGES, scorePath, scoreText, type GameName } from './score'
import { CARD, drawScore } from './score-card'

/*
 * A shared score's address, answered by the Worker without starting Next:
 *
 *   /play/alerts/265       a page whose link preview says the score. It sends people on to the game.
 *   /play/alerts/265.png   the card in that preview.
 *
 * The score is whatever the address says: it's a boast, not a record.
 */

const WORDS = { ar, en, es, ja, ko, ur, vi, zh }
const ADDRESS = /^\/play\/([a-z-]+)\/(\d{1,9}(?:\.\d\d)?)(\.png)?$/

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

/** Null when the address isn't a shared score's. */
export async function answerScore(request: Request, assets: Assets): Promise<Response | null> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null
  const url = new URL(request.url)
  // lib/prebuilt.ts sends www to the main address.
  if (url.hostname.startsWith('www.')) return null
  const { locale, path } = splitLocale(url.pathname)
  const [, name, number, image = ''] = ADDRESS.exec(path) ?? []
  if (!name || !Object.hasOwn(GAME_PAGES, name)) return null
  const game = name as GameName
  const score = Number(number)
  // One address a score, as the game writes it, and only scores it lets people share.
  if (score < 1 || url.pathname !== scorePath(locale, game, score) + image) return null
  const reply = (body: BodyInit, type: string) =>
    new Response(request.method === 'HEAD' ? null : body, {
      headers: {
        'content-type': type,
        'cache-control': 'public, max-age=604800',
        'x-content-type-options': 'nosniff',
        // Not inside another site's page, like the rest of the site (next.config.js).
        'content-security-policy': "frame-ancestors 'none'",
        'x-frame-options': 'DENY',
        // Endless scores: for link previews, not for search.
        'x-robots-tag': 'noindex',
      },
    })

  if (image) {
    const card = await assets.fetch(`${url.origin}/static/images/scores/${locale}/${game}.png`)
    if (!card.ok) return null
    const png = drawScore(new Uint8Array(await card.arrayBuffer()), scoreText(locale, game, score))
    return reply(png, 'image/png')
  }

  const t = WORDS[locale]
  const text = scoreText(locale, game, score)
  const title = escape(`${t.title(text, t.games[game])} | OpenLIT`)
  const about = escape(`${t.brag[game](text)} ${t.challenge}`)
  const here = siteMetadata.siteUrl + scorePath(locale, game, score)
  const to = localePath(locale, GAME_PAGES[game])
  return reply(
    `<!doctype html>
<html lang="${LANG_TAG[locale]}" dir="${dirOf(locale)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="OpenLIT">
<meta property="og:locale" content="${OG_LOCALE[locale]}">
<meta property="og:url" content="${here}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:image" content="${here}.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="${CARD.width}">
<meta property="og:image:height" content="${CARD.height}">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${about}">
<meta name="twitter:image" content="${here}.png">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#08080b;font:18px system-ui}a{color:#fa7904}</style>
<script>location.replace(${JSON.stringify(to)})</script>
</head>
<body><a href="${to}">${title}</a></body>
</html>`,
    'text/html; charset=utf-8'
  )
}
