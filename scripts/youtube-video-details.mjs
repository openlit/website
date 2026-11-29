// Snapshots upload date, description, and duration for every video on the
// OpenLIT YouTube channel into constants/youtube-video-details.json.
//
// Why: the channel feeds list only recent uploads, and YouTube does not serve
// watch pages to Cloudflare's IPs, so older videos had no upload date on the
// live site (invalid VideoObject, no sitemap date). The catalog reads this
// snapshot first and fetches watch pages only for videos it lacks.
//
// Runs before `next build`. It never fails the build: on any error it keeps
// the committed snapshot and adds only what it could fetch.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const out = path.join(root, 'constants/youtube-video-details.json')
const channelId = process.env.YOUTUBE_CHANNEL_ID?.trim() || 'UCu2sVCs3BHaQiyWoWwlJ3rg'
const headers = {
  'User-Agent': 'Mozilla/5.0 (compatible; OpenLITBot/1.0; +https://openlit.io) AppleWebKit/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
  Cookie: 'CONSENT=YES+cb; SOCS=CAI',
}

function jsonString(html, key) {
  const match = html.match(new RegExp(`"${key}":"((?:[^"\\\\]|\\\\.)*)"`))
  if (!match) return undefined
  try {
    return JSON.parse(`"${match[1]}"`)
  } catch {
    return undefined
  }
}

function secondsToIso(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || (!h && !m) ? `${s}S` : ''}`
}

async function text(url) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response.text()
}

async function main() {
  const existing = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {}
  const ids = new Set()
  for (const tab of ['videos', 'shorts']) {
    try {
      const html = await text(`https://www.youtube.com/channel/${channelId}/${tab}`)
      for (const [, id] of html.matchAll(/"videoId":"([A-Za-z0-9_-]{11})"/g)) ids.add(id)
    } catch (error) {
      console.warn(`youtube-video-details: ${tab} tab unavailable (${error.message})`)
    }
  }

  const details = { ...existing }
  for (const id of ids) {
    if (details[id]?.publishedAt && details[id]?.description) continue
    try {
      const html = await text(`https://www.youtube.com/watch?v=${id}&hl=en&gl=US`)
      // Skip anything that is not this channel's video.
      if (jsonString(html, 'channelId') !== channelId) continue
      const publishedAt = jsonString(html, 'publishDate') || jsonString(html, 'uploadDate')
      const seconds = Number(jsonString(html, 'lengthSeconds'))
      if (!publishedAt || Number.isNaN(new Date(publishedAt).getTime())) continue
      details[id] = {
        publishedAt,
        description: jsonString(html, 'shortDescription') || '',
        ...(seconds > 0 ? { duration: secondsToIso(seconds) } : {}),
      }
    } catch (error) {
      console.warn(`youtube-video-details: ${id} unavailable (${error.message})`)
    }
  }

  const sorted = Object.fromEntries(Object.entries(details).sort(([a], [b]) => a.localeCompare(b)))
  const next = `${JSON.stringify(sorted, null, 2)}\n`
  if (!existsSync(out) || readFileSync(out, 'utf8') !== next) writeFileSync(out, next)
  console.log(`youtube-video-details: ${Object.keys(sorted).length} videos`)
}

main().catch((error) => {
  console.warn(`youtube-video-details: kept existing snapshot (${error.message})`)
})
