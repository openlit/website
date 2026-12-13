import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { clipDescription, genPageMetadata } from 'app/seo'
import ShortsFeed from '@/components/shorts/shorts-feed'
import JsonLd from '@/components/json-ld'
import {
  createJsonLdGraph,
  createVideoObjectSchema,
  createWebPageSchema,
} from '@/components/structuredData'
import {
  durationForSchema,
  getVideoById,
  getYoutubeCatalog,
  getYoutubeChannelUrl,
  youtubeEmbedUrl,
  youtubeShortsUrl,
  YOUTUBE_REVALIDATE_SECONDS,
} from 'lib/youtube'

// Route segment config must be a literal: keep in step with YOUTUBE_REVALIDATE_SECONDS.
export const revalidate = 3600

type PageProps = {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const catalog = await getYoutubeCatalog()
  return catalog.shorts.map((video) => ({ id: video.id }))
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params
  const { video } = await getVideoById(params.id)
  if (!video) {
    return genPageMetadata({
      title: 'Short not found',
      description: 'This OpenLIT Short could not be found.',
      canonicalUrl: `https://openlit.io/shorts/${params.id}`,
    })
  }

  if (!video.isShort) {
    return genPageMetadata({
      title: video.title,
      description: clipDescription(video.description || video.title),
      canonicalUrl: `https://openlit.io/videos/${video.id}`,
    })
  }

  const description = clipDescription(video.description || video.title)
  const watchUrl = `https://openlit.io/shorts/${video.id}`
  const embed = youtubeEmbedUrl(video.id)

  return {
    ...genPageMetadata({
      title: video.title,
      description,
      image: video.thumbnailUrl,
      canonicalUrl: watchUrl,
    }),
    openGraph: {
      title: `${video.title} | OpenLIT`,
      description,
      url: watchUrl,
      type: 'video.other',
      images: [video.thumbnailUrl],
      videos: [
        {
          url: embed,
          secureUrl: embed,
          type: 'text/html',
          width: 720,
          height: 1280,
        },
      ],
    },
    twitter: {
      card: 'player',
      title: `${video.title} | OpenLIT`,
      description,
      images: [video.thumbnailUrl],
      players: {
        playerUrl: embed,
        streamUrl: youtubeShortsUrl(video.id),
        width: 720,
        height: 1280,
      },
    },
  }
}

export default async function ShortWatchPage(props: PageProps) {
  const params = await props.params
  const { video, catalog } = await getVideoById(params.id)
  if (!video) notFound()
  if (!video.isShort) redirect(`/videos/${video.id}`)

  const watchUrl = `https://openlit.io/shorts/${video.id}`
  const description = video.description || video.title
  const embed = youtubeEmbedUrl(video.id)

  const pageSchema = createWebPageSchema(video.title, watchUrl, description, [
    { name: 'Home', url: 'https://openlit.io' },
    { name: 'Shorts', url: 'https://openlit.io/shorts' },
    { name: video.title, url: watchUrl },
  ])

  const videoSchema = createVideoObjectSchema({
    name: video.title,
    description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.publishedAt || undefined,
    duration: durationForSchema(video.duration),
    embedUrl: embed,
    watchPageUrl: watchUrl,
  })

  // Start the feed at this short, in the HTML as well as on screen, so it is
  // the first and main video on its own watch page. Google does not index a
  // video as a watch-page video when other videos come before it.
  const index = catalog.shorts.findIndex((item) => item.id === video.id)
  const ordered = [...catalog.shorts.slice(index), ...catalog.shorts.slice(0, index)]

  return (
    <div className="w-full">
      <JsonLd data={createJsonLdGraph([pageSchema, videoSchema])} />
      <ShortsFeed shorts={ordered} initialId={video.id} channelUrl={getYoutubeChannelUrl()} />
    </div>
  )
}
