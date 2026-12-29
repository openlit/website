import { clipDescription, genPageMetadata } from 'app/seo'
import VideosList from '@/components/videos/videos-list'
import JsonLd from '@/components/json-ld'
import { createListPageSchema } from '@/components/structuredData'
import { getYoutubeCatalog } from 'lib/youtube'
import siteMetadata from 'data/siteMetadata'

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

  const schema = createListPageSchema({
    name: TITLE,
    url: 'https://openlit.io/videos',
    description: DESCRIPTION,
    crumbs: [
      { name: 'Home', url: 'https://openlit.io' },
      { name: 'Videos', url: 'https://openlit.io/videos' },
    ],
    list: {
      name: 'OpenLIT YouTube videos',
      items: catalog.videos.map((video) => ({
        name: video.title,
        url: `${siteMetadata.siteUrl}/videos/${video.id}`,
        description: clipDescription(video.description || video.title),
      })),
    },
  })

  return (
    <>
      <JsonLd data={schema} />
      <VideosList videos={catalog.videos} error={catalog.error} />
    </>
  )
}
