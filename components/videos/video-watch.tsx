import { Clapperboard, ExternalLink } from 'lucide-react'
import YoutubeEmbed from './youtube-embed'
import { formatDuration, formatPublished, VideoCard } from './video-card'
import { Button } from '@/components/ui/button'
import { ArticleBar, BarDot } from '@/components/shell/article-bar'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { TileGrid } from '@/components/ui/tiles'
import type { YoutubeVideo } from 'lib/youtube/types'
import { youtubeWatchUrl } from 'lib/youtube/config'

/*
 * A video's watch page, in the blog post's look: the pinned bar (back to the
 * videos, the date and length), the player, the title and notes, then more
 * videos as hairline tiles. The player is a server-rendered iframe so search
 * engines see a watch page.
 */
export default function VideoWatch({
  video,
  related = [],
}: {
  video: YoutubeVideo
  related?: YoutubeVideo[]
}) {
  const published = formatPublished(video.publishedAt, 'long')
  const duration = formatDuration(video.duration)

  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <ArticleBar
        back={{ href: '/videos', label: 'Back to the videos' }}
        icon={<Clapperboard aria-hidden />}
        section="Videos"
      >
        {published ? <time dateTime={video.publishedAt}>{published}</time> : null}
        {published && duration ? <BarDot /> : null}
        {duration ? <span className="tabular-nums">{duration}</span> : null}
      </ArticleBar>

      <article className="mx-auto w-full max-w-4xl px-5 pb-16 pt-8 md:pt-12">
        <div className="border border-fp-line2 bg-black p-px">
          <YoutubeEmbed videoId={video.id} title={video.title} className="rounded-none" />
        </div>
        <h1 className="mt-8 text-balance text-3xl font-medium tracking-tight text-fp-ink md:text-4xl md:leading-[1.15]">
          {video.title}
        </h1>
        {video.description ? (
          <p className="mt-5 whitespace-pre-line text-[16px] leading-relaxed text-fp-ink2">
            {video.description}
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-2">
          <Button href={youtubeWatchUrl(video.id)} external size="sm">
            Watch on YouTube
            <ExternalLink aria-hidden className="ml-1.5 size-3.5" />
          </Button>
          <Button href="/shorts" variant="ghost" size="sm">
            Watch the shorts
          </Button>
        </div>
      </article>

      {related.length ? (
        <Frame>
          <Block closed className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="more-videos">
            <SectionHead id="more-videos" title="More videos" />
            <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <VideoCard key={item.id} video={item} />
              ))}
            </TileGrid>
          </Block>
        </Frame>
      ) : null}
    </div>
  )
}
