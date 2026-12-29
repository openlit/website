import { redirect } from 'next/navigation'
import { genPageMetadata } from 'app/seo'
import ShortsFeed from '@/components/shorts/shorts-feed'
import JsonLd from '@/components/json-ld'
import { createListPageSchema } from '@/components/structuredData'
import { getYoutubeCatalog, getYoutubeChannelUrl } from 'lib/youtube'

const TITLE = 'OpenLIT Shorts: Quick Agent Observability Tips'
const DESCRIPTION =
  'Short OpenLIT videos with quick tips on AI agent cost, ROI, tracing, evals and prompt management. Swipe like YouTube Shorts; plays count on YouTube.'

export const metadata = genPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'OpenLIT Shorts',
    'YouTube Shorts',
    'agent observability shorts',
    'AI cost tips',
    'LLM monitoring short video',
  ],
  canonicalUrl: 'https://openlit.io/shorts',
  markdownUrl: 'https://openlit.io/shorts.md',
})

export default async function ShortsIndexPage() {
  const catalog = await getYoutubeCatalog()
  if (catalog.shorts[0]?.id) {
    redirect(`/shorts/${catalog.shorts[0].id}`)
  }

  const schema = createListPageSchema({
    name: TITLE,
    url: 'https://openlit.io/shorts',
    description: DESCRIPTION,
    crumbs: [
      { name: 'Home', url: 'https://openlit.io' },
      { name: 'Shorts', url: 'https://openlit.io/shorts' },
    ],
    list: { name: 'OpenLIT YouTube Shorts', items: [] },
  })

  return (
    <div className="w-full">
      <JsonLd data={schema} />
      <ShortsFeed shorts={catalog.shorts} channelUrl={getYoutubeChannelUrl()} />
    </div>
  )
}
