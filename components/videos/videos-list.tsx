import { Clapperboard, ExternalLink } from 'lucide-react'
import { FeaturedVideo, VIDEO_CATEGORIES, VideoCard, videoCategories } from './video-card'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shell/page-header'
import { ListSearch, ListSearchStatus } from '@/components/ui/list-search'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { TileGrid } from '@/components/ui/tiles'
import { NightSky } from '@/components/home/river-scene'
import { pixelFont } from '@/components/home/pixel-font'
import type { YoutubeVideo } from 'lib/youtube/types'
import { getYoutubeChannelUrl } from 'lib/youtube/config'

/*
 * /videos, in the blog's look: the title bar with search and a category
 * filter, a night-sky hero, the newest video wide, then the rest as hairline
 * tiles. Everything is in the server HTML; the filter only hides tiles.
 */

export const VIDEOS_DESCRIPTION =
  'Demos, incident replays and how-tos from the OpenLIT YouTube channel: what AI agents cost, what they return, and how to watch them. New uploads appear here on their own.'

export default function VideosList({ videos, error }: { videos: YoutubeVideo[]; error?: string }) {
  const channelUrl = getYoutubeChannelUrl()
  const [latest, ...rest] = videos

  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <PageHeader
        icon={<Clapperboard />}
        title="Videos"
        actions={
          videos.length ? (
            <ListSearch
              scope="video-list"
              label="Search the videos"
              placeholder="Search videos"
              empty="No videos match that. Try fewer or other words."
              clear="Clear the search"
              categories={{
                label: 'Filter by category',
                all: 'All categories',
                options: VIDEO_CATEGORIES.filter((c) =>
                  videos.some((v) => videoCategories(v).includes(c.value))
                ).map(({ value, label }) => ({ value, label })),
              }}
            />
          ) : null
        }
      />

      <section
        aria-labelledby="videos-title"
        className="relative isolate overflow-hidden bg-fp-bg pb-[clamp(3rem,6cqi,5rem)] text-fp-ink"
      >
        <NightSky />
        <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-col items-center pt-[clamp(2rem,4.5cqi,4rem)] text-center">
          <h1
            id="videos-title"
            className="cv-h1 fp-rise text-[clamp(1.375rem,7.2cqi,2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]!"
          >
            <span className="block text-balance">OpenLIT Videos</span>{' '}
            <span
              className={`${pixelFont.className} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal [word-spacing:-0.4em]`}
            >
              Now playing
            </span>
          </h1>
          <p
            className="fp-rise mt-5 max-w-[40rem] text-pretty text-[15px] leading-relaxed text-fp-ink2 sm:text-[17px]"
            style={{ animationDelay: '60ms' }}
          >
            {VIDEOS_DESCRIPTION}
          </p>
          <div
            className="fp-rise mt-7 flex flex-wrap justify-center gap-2"
            style={{ animationDelay: '120ms' }}
          >
            <Button href="/shorts" variant="ghost" size="sm">
              Watch the shorts
            </Button>
            <Button href={channelUrl} external variant="ghost" size="sm">
              YouTube channel
              <ExternalLink aria-hidden className="ml-1.5 size-3.5" />
            </Button>
          </div>
        </div>
      </section>

      <Frame>
        {videos.length ? (
          <div id="video-list">
            <ListSearchStatus scope="video-list" />
            {latest ? (
              <div data-search-group>
                <Block labelledBy="latest-video">
                  <h2 id="latest-video" className="sr-only">
                    Latest video
                  </h2>
                  <FeaturedVideo video={latest} />
                </Block>
              </div>
            ) : null}
            <div data-search-group>
              <Block closed className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="all-videos">
                <SectionHead id="all-videos" title="All videos" />
                <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                  {/* Fill the last row, so the hairline grid has no hole. */}
                  {Array.from({ length: (3 - (rest.length % 3)) % 3 }, (_, i) => (
                    <div
                      key={i}
                      aria-hidden="true"
                      data-search-filler
                      className="hidden bg-fp-bg lg:block"
                    />
                  ))}
                </TileGrid>
              </Block>
            </div>
          </div>
        ) : (
          <Block closed labelledBy="no-videos">
            <div className="px-6 py-16 text-center">
              <h2 id="no-videos" className="text-xl font-medium text-fp-ink">
                Videos are unavailable right now
              </h2>
              <p className="mx-auto mt-2 max-w-md text-[15px] text-fp-ink2">
                {error
                  ? 'We could not reach the OpenLIT YouTube feed. Try again later, or watch on YouTube.'
                  : 'No videos are listed yet. Check back soon, or visit the channel on YouTube.'}
              </p>
              <Button href={channelUrl} external className="mt-6">
                Open the YouTube channel
                <ExternalLink aria-hidden className="ml-2 size-4" />
              </Button>
            </div>
          </Block>
        )}
      </Frame>
    </div>
  )
}
