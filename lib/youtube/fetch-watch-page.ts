import { youtubeWatchUrl, YOUTUBE_REVALIDATE_SECONDS } from './config'

export type WatchPageDetails = {
  description?: string
  publishedAt?: string
  /** ISO 8601 duration, e.g. PT4M30S */
  duration?: string
}

function jsonString(html: string, key: string) {
  const match = html.match(new RegExp(`"${key}":"((?:[^"\\\\]|\\\\.)*)"`))
  if (!match) return undefined
  try {
    return JSON.parse(`"${match[1]}"`) as string
  } catch {
    return undefined
  }
}

function secondsToIso(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || (!h && !m) ? `${s}S` : ''}`
}

/**
 * Reads the upload date, full description, and length from a public YouTube
 * watch page. Used only for videos the RSS feeds did not cover (the channel
 * feed lists the latest 15 uploads), so every openlit.io watch page gets a
 * real description and an ISO upload date for its VideoObject.
 */
export async function fetchWatchPageDetails(id: string): Promise<WatchPageDetails | null> {
  try {
    const response = await fetch(`${youtubeWatchUrl(id)}&hl=en&gl=US`, {
      next: { revalidate: YOUTUBE_REVALIDATE_SECONDS * 24 },
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; OpenLITBot/1.0; +https://openlit.io) AppleWebKit/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
        // From datacenter IPs (Cloudflare) YouTube can answer with its cookie
        // consent page instead of the video page; these cookies skip it.
        Cookie: 'CONSENT=YES+cb; SOCS=CAI',
      },
    })
    if (!response.ok) return null
    const html = await response.text()
    const publishedAt = jsonString(html, 'publishDate') || jsonString(html, 'uploadDate')
    const lengthSeconds = Number(jsonString(html, 'lengthSeconds'))
    return {
      description: jsonString(html, 'shortDescription'),
      publishedAt:
        publishedAt && !Number.isNaN(new Date(publishedAt).getTime()) ? publishedAt : undefined,
      duration: lengthSeconds > 0 ? secondsToIso(lengthSeconds) : undefined,
    }
  } catch {
    return null
  }
}
