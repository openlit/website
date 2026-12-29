import Image from 'next/image'
import { ArrowRightIcon, PlayIcon } from 'lucide-react'
import { CardLink } from '@/components/ui/card-link'
import { Badge } from '@/components/ui/badge'
import { pixelFont } from '@/components/home/pixel-font'
import type { YoutubeVideo } from 'lib/youtube/types'
import { parseIsoDurationSeconds } from 'lib/youtube/duration'
import { cn } from 'lib/utils'

/*
 * The videos list's tiles, in the blog's look: a hairline-framed thumbnail
 * (a facade: no YouTube iframe loads until the watch page), a white title, a
 * muted date, and quiet category chips. Categories come from the title, so a
 * new upload sorts itself.
 */

export const VIDEO_CATEGORIES = [
  { value: 'incidents', label: 'Incidents', match: /incident|outage|went missing/ },
  { value: 'agents', label: 'Agent cost', match: /\bagents?\b|cost|roi/ },
  {
    value: 'dashboards',
    label: 'Dashboards',
    match: /dashboard|widget|chart|filter|folder|pin a|home board|auto refresh|drag and drop/,
  },
  {
    value: 'tours',
    label: 'Product tours',
    match: /overview|introduction|what is|enterprise|connectors?|explained/,
  },
] as const

export function videoCategories(video: YoutubeVideo) {
  const text = video.title.toLowerCase()
  return VIDEO_CATEGORIES.filter((c) => c.match.test(text)).map((c) => c.value)
}

const LABEL: Record<string, string> = Object.fromEntries(
  VIDEO_CATEGORIES.map((c) => [c.value, c.label])
)

export function formatDuration(iso?: string) {
  const seconds = parseIsoDurationSeconds(iso)
  if (typeof seconds !== 'number') return undefined
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function formatPublished(value?: string, month: 'short' | 'long' = 'short') {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric' })
}

/** What a search over the list matches a video on. */
const videoSearchText = (video: YoutubeVideo) => `${video.title} ${video.description}`

function Thumb({
  video,
  sizes,
  priority,
}: {
  video: YoutubeVideo
  sizes: string
  priority?: boolean
}) {
  const duration = formatDuration(video.duration)
  return (
    <span className="relative block aspect-video overflow-hidden border border-fp-line2 bg-black">
      <Image
        src={video.thumbnailUrl}
        alt=""
        fill
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? 'high' : undefined}
        // Only the lead image, the page's first big paint, comes from our own
        // server, resized; the small lazy ones come straight from YouTube, free.
        unoptimized={!priority}
        className="ease-(--ease-out) object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-11 items-center justify-center rounded-[4px] bg-[#120c08]/80 text-white transition-colors duration-200 group-hover:bg-[#fa7904] group-hover:text-[#120c08]">
          <PlayIcon aria-hidden className="ml-0.5 size-4 fill-current" />
        </span>
      </span>
      {duration ? (
        <span className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-white">
          {duration}
        </span>
      ) : null}
    </span>
  )
}

function Chips({ video }: { video: YoutubeVideo }) {
  const cats = videoCategories(video).slice(0, 2)
  if (!cats.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5">
      {cats.map((c) => (
        <Badge as="li" key={c} className="text-[11px]">
          {LABEL[c]}
        </Badge>
      ))}
    </ul>
  )
}

function Published({ video }: { video: YoutubeVideo }) {
  const published = formatPublished(video.publishedAt)
  if (!published) return null
  return (
    <span className="mt-auto pt-4 text-[13px] text-fp-ink3">
      <time dateTime={video.publishedAt}>{published}</time>
    </span>
  )
}

/** The newest video, wide. */
export function FeaturedVideo({ video }: { video: YoutubeVideo }) {
  return (
    <CardLink
      href={`/videos/${video.id}`}
      search={videoSearchText(video)}
      category={videoCategories(video).join(' ')}
      className="group grid items-center gap-8 bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8 md:grid-cols-12 md:gap-10"
    >
      <span className="block md:col-span-7">
        <Thumb
          video={video}
          priority
          sizes="(min-width: 1280px) 700px, (min-width: 768px) 55vw, 100vw"
        />
      </span>
      <span className="flex h-full flex-col md:col-span-5">
        <span
          className={`${pixelFont.className} mb-4 inline-flex w-fit bg-[#fa7904] px-1.5 py-1 text-[9px] uppercase leading-none text-[#120c08]`}
        >
          Latest
        </span>
        <h2 className="mt-1 text-balance text-[clamp(1.375rem,2.4cqi,1.875rem)] font-medium leading-tight tracking-tight text-fp-ink">
          {video.title}
        </h2>
        {video.description ? (
          <span className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-fp-ink2">
            {video.description}
          </span>
        ) : null}
        <span className="mt-5">
          <Chips video={video} />
        </span>
        <Published video={video} />
        <span className="text-(--px-orange) mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium">
          Watch video
          <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </span>
    </CardLink>
  )
}

/** One video in the grid. */
export function VideoCard({
  video,
  className,
  headingLevel = 3,
}: {
  video: YoutubeVideo
  className?: string
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <CardLink
      href={`/videos/${video.id}`}
      search={videoSearchText(video)}
      category={videoCategories(video).join(' ')}
      className={cn(
        'group flex flex-col bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8',
        className
      )}
    >
      <span className="mb-6 block">
        <Thumb
          video={video}
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        />
      </span>
      <Heading className="flex items-start gap-2 text-[17px] font-medium leading-snug text-fp-ink">
        <span className="line-clamp-3 text-balance">{video.title}</span>
        <ArrowRightIcon className="mt-1 size-4 shrink-0 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
      </Heading>
      <span className="mt-4">
        <Chips video={video} />
      </span>
      <Published video={video} />
    </CardLink>
  )
}
