import type { YoutubeCatalog, YoutubeVideo } from './types'
import { getYoutubeApiKey, getYoutubeChannelId, YOUTUBE_REVALIDATE_SECONDS } from './config'
import { parseYoutubeAtomFeed } from './parse-rss'
import { enrichShortFlags } from './shorts-detect'
import { fetchYoutubeViaApi } from './fetch-api'
import { fetchChannelPlaylistIds, fetchYoutubeViaChannelPages } from './fetch-channel-page'
import { fetchWatchPageDetails, type WatchPageDetails } from './fetch-watch-page'
import videoDetailsSnapshot from 'constants/youtube-video-details.json'

export type { YoutubeCatalog, YoutubeVideo } from './types'

export {
  DEFAULT_YOUTUBE_CHANNEL_ID,
  getYoutubeChannelId,
  getYoutubeChannelUrl,
  getYoutubeApiKey,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
  youtubeShortsUrl,
  YOUTUBE_REVALIDATE_SECONDS,
  YOUTUBE_CHANNEL_HANDLE,
} from './config'

export { parseIsoDurationSeconds } from './duration'

async function fetchAtomFeed(query: string): Promise<YoutubeVideo[]> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?${query}`
  const response = await fetch(feedUrl, {
    next: { revalidate: YOUTUBE_REVALIDATE_SECONDS },
    headers: {
      Accept: 'application/atom+xml, application/xml, text/xml, */*',
      'User-Agent': 'Mozilla/5.0 (compatible; OpenLITBot/1.0; +https://openlit.io)',
    },
  })

  if (!response.ok) {
    throw new Error(`YouTube RSS feed returned ${response.status}`)
  }

  const xml = await response.text()
  if (!xml.includes('<entry') && !xml.includes('<feed')) {
    throw new Error('YouTube RSS feed returned unexpected payload')
  }

  return parseYoutubeAtomFeed(xml)
}

function splitCatalog(items: YoutubeVideo[]): Pick<YoutubeCatalog, 'videos' | 'shorts'> {
  const shorts = items.filter((item) => item.isShort)
  const videos = items.filter((item) => !item.isShort)
  return { videos, shorts }
}

function isIsoDate(value: string | undefined) {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}/.test(value))
}

function byNewest(a: YoutubeVideo, b: YoutubeVideo) {
  const at = isIsoDate(a.publishedAt) ? new Date(a.publishedAt).getTime() : 0
  const bt = isIsoDate(b.publishedAt) ? new Date(b.publishedAt).getTime() : 0
  return bt - at
}

/**
 * Upload date, description, and duration per video, snapshotted at build
 * time by scripts/youtube-video-details.mjs. YouTube does not serve watch
 * pages to Cloudflare's IPs, so live lookups cannot be relied on there.
 */
const VIDEO_DETAILS: Record<string, WatchPageDetails> = videoDetailsSnapshot

function withDetails(item: YoutubeVideo, extra: WatchPageDetails | null | undefined) {
  if (!extra) return item
  return {
    ...item,
    description: item.description || extra.description || '',
    publishedAt: isIsoDate(item.publishedAt) ? item.publishedAt : extra.publishedAt || '',
    duration: item.duration || extra.duration,
  }
}

/** Parallel watch-page lookups, for videos no feed or snapshot covered. */
const WATCH_PAGE_CONCURRENCY = 6

/**
 * Builds the catalog without an API key by merging every public source:
 *
 * - the channel Atom feed (ISO dates and descriptions, but only the latest 15
 *   uploads, which is why older videos were missing from openlit.io)
 * - the channel's playlist feeds (15 each, same metadata)
 * - the channel /videos and /shorts tabs (every upload, and the authoritative
 *   Short vs long-form split, but relative dates and no descriptions)
 *
 * Videos still missing an ISO upload date or description afterwards get them
 * from their watch page, so each openlit.io watch page has a valid
 * VideoObject (uploadDate is required) and real text about the video.
 */
async function fetchMergedCatalog(channelId: string, errors: string[]) {
  const [uploads, tabs, playlistIds] = await Promise.all([
    fetchAtomFeed(`channel_id=${encodeURIComponent(channelId)}`).catch((error) => {
      errors.push(error instanceof Error ? error.message : 'YouTube RSS failed')
      return [] as YoutubeVideo[]
    }),
    fetchYoutubeViaChannelPages().catch((error) => {
      errors.push(error instanceof Error ? error.message : 'Channel pages failed')
      return [] as YoutubeVideo[]
    }),
    fetchChannelPlaylistIds(),
  ])

  const playlists = await Promise.all(
    playlistIds
      .slice(0, 10)
      .map((id) =>
        fetchAtomFeed(`playlist_id=${encodeURIComponent(id)}`).catch(() => [] as YoutubeVideo[])
      )
  )
  // Playlists can include other creators' videos: keep only this channel's.
  const ownPlaylistItems = playlists.flat().filter((item) => item.channelId === channelId)

  const byId = new Map<string, YoutubeVideo>()
  const tabShortFlag = new Map(tabs.map((item) => [item.id, item.isShort]))

  // Feeds first: they carry ISO dates and full descriptions.
  for (const item of [...uploads, ...ownPlaylistItems]) {
    if (!byId.has(item.id)) byId.set(item.id, item)
  }
  for (const item of tabs) {
    const existing = byId.get(item.id)
    if (!existing) {
      byId.set(item.id, {
        ...item,
        // Relative dates ("3 months ago") are not valid uploadDate values.
        publishedAt: isIsoDate(item.publishedAt) ? item.publishedAt : '',
      })
    }
  }

  let items = Array.from(byId.values()).map((item) =>
    tabShortFlag.has(item.id) ? { ...item, isShort: Boolean(tabShortFlag.get(item.id)) } : item
  )
  if (!items.length) return null

  // Feed-only items not listed on a tab: confirm Short vs long-form by URL.
  const unknown = items.filter((item) => !tabShortFlag.has(item.id))
  if (unknown.length) {
    const checked = new Map(
      (await enrichShortFlags(unknown)).map((item) => [item.id, item.isShort])
    )
    items = items.map((item) =>
      checked.has(item.id) ? { ...item, isShort: Boolean(checked.get(item.id)) } : item
    )
  }

  items = items.map((item) => withDetails(item, VIDEO_DETAILS[item.id]))

  const needsDetails = items.filter((item) => !isIsoDate(item.publishedAt) || !item.description)
  if (needsDetails.length) {
    const details = new Map<string, Awaited<ReturnType<typeof fetchWatchPageDetails>>>()
    // Every video gets its lookup, a few at a time. These are cached for a
    // day, so only new videos cost a request on later catalog loads.
    for (let i = 0; i < needsDetails.length; i += WATCH_PAGE_CONCURRENCY) {
      const batch = needsDetails.slice(i, i + WATCH_PAGE_CONCURRENCY)
      const results = await Promise.all(
        batch.map(async (item) => [item.id, await fetchWatchPageDetails(item.id)] as const)
      )
      for (const [id, detail] of results) details.set(id, detail)
    }
    items = items.map((item) => withDetails(item, details.get(item.id)))
  }

  return items.sort(byNewest)
}

/**
 * Load OpenLIT YouTube videos.
 *
 * Data source priority:
 * 1. YouTube Data API v3 when `YOUTUBE_API_KEY` is set
 * 2. Without a key: the channel feed, playlist feeds, and channel tabs merged
 *    (see fetchMergedCatalog), so the catalog is not capped at 15 uploads
 *
 * Fails soft: returns empty lists with an error message for the UI.
 */
export async function getYoutubeCatalog(): Promise<YoutubeCatalog> {
  const fetchedAt = new Date().toISOString()
  const channelId = getYoutubeChannelId()
  const errors: string[] = []

  if (getYoutubeApiKey()) {
    try {
      const items = await fetchYoutubeViaApi()
      return { ...splitCatalog(items), source: 'api', fetchedAt }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'YouTube API failed')
    }
  }

  try {
    const items = await fetchMergedCatalog(channelId, errors)
    if (items) {
      // A source failing while others worked is not worth a visitor-facing banner.
      if (errors.length) console.warn(`YouTube catalog: ${errors.join(' | ')}`)
      return { ...splitCatalog(items), source: 'merged', fetchedAt }
    }
  } catch (error) {
    errors.push(error instanceof Error ? error.message : 'YouTube catalog merge failed')
  }

  return {
    videos: [],
    shorts: [],
    source: 'none',
    fetchedAt,
    error: errors.join(' | ') || 'YouTube catalog unavailable',
  }
}

export async function getLongFormVideos() {
  const catalog = await getYoutubeCatalog()
  return { ...catalog, items: catalog.videos }
}

export async function getShortsVideos() {
  const catalog = await getYoutubeCatalog()
  return { ...catalog, items: catalog.shorts }
}

export async function getVideoById(id: string): Promise<{
  video: YoutubeVideo | null
  catalog: YoutubeCatalog
}> {
  const catalog = await getYoutubeCatalog()
  const video =
    catalog.videos.find((item) => item.id === id) ||
    catalog.shorts.find((item) => item.id === id) ||
    null
  return { video, catalog }
}

/** Format ISO duration or return undefined for schema.org. */
export function durationForSchema(duration?: string) {
  return duration && /^PT/i.test(duration) ? duration : undefined
}
