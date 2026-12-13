import { genPageMetadata } from 'app/seo'
import VideosList from '@/components/videos/videos-list'
import JsonLd from '@/components/json-ld'
import {
  createItemListSchema,
  createJsonLdGraph,
  createWebPageSchema,
} from '@/components/structuredData'
import { getYoutubeCatalog, YOUTUBE_REVALIDATE_SECONDS } from 'lib/youtube'
import siteMetadata from 'data/siteMetadata'

// Route segment config must be a literal: keep in step with YOUTUBE_REVALIDATE_SECONDS.
export const revalidate = 3600

const TITLE = 'OpenLIT Videos: Agent Observability Demos & Talks'
const DESCRIPTION =
  'Watch OpenLIT demos, talks and deep dives on AI agent cost, ROI, tracing, evals and prompt management, updated from the OpenLIT YouTube channel.'

export const metadata = genPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'OpenLIT videos',
    'OpenLIT YouTube',
    'agent observability demo',
    'AI cost tracking video',
    'AI agent monitoring tutorial',
  ],
  canonicalUrl: 'https://openlit.io/videos',
  markdownUrl: 'https://openlit.io/videos.md',
})

export default async function VideosPage() {
  const catalog = await getYoutubeCatalog()

  const pageSchema = createWebPageSchema(TITLE, 'https://openlit.io/videos', DESCRIPTION, [
    { name: 'Home', url: 'https://openlit.io' },
    { name: 'Videos', url: 'https://openlit.io/videos' },
  ])

  const listSchema = createItemListSchema({
    name: 'OpenLIT YouTube videos',
    url: 'https://openlit.io/videos',
    description: DESCRIPTION,
    items: catalog.videos.slice(0, 30).map((video) => ({
      name: video.title,
      url: `${siteMetadata.siteUrl}/videos/${video.id}`,
      description: video.description,
    })),
  })

  return (
    <>
      <JsonLd data={createJsonLdGraph([pageSchema, listSchema])} />
      <VideosList videos={catalog.videos} error={catalog.error} />
    </>
  )
}
