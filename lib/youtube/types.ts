export type YoutubeVideo = {
  id: string
  title: string
  description: string
  publishedAt: string
  thumbnailUrl: string
  url: string
  embedUrl: string
  /** ISO 8601 duration when known (API path only). */
  duration?: string
  isShort: boolean
  /** Uploader's channel ID, when the source reports it (Atom feeds do). */
  channelId?: string
}

export type YoutubeCatalog = {
  videos: YoutubeVideo[]
  shorts: YoutubeVideo[]
  source: 'rss' | 'api' | 'channel-page' | 'merged' | 'none'
  fetchedAt: string
  error?: string
}
