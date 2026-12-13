import {
  BLOG_CATEGORIES,
  categoriesOf,
  FeaturedPost,
  PostCard,
  searchText,
} from '@/layouts/post-list'
import { ListSearch, ListSearchStatus } from '@/components/ui/list-search'
import { allCoreContent, sortPosts } from 'lib/content'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import {
  createItemListSchema,
  createJsonLdGraph,
  createWebPageSchema,
} from '@/components/structuredData'
import JsonLd from '@/components/json-ld'
import { PageHeader } from '@/components/shell/page-header'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { TileGrid } from '@/components/ui/tiles'
import { NightSky } from '@/components/home/river-scene'
import { pixelFont } from '@/components/home/pixel-font'
import { Newspaper } from 'lucide-react'
import siteMetadata from 'data/siteMetadata'

const BLOG_TITLE = 'OpenLIT Blog: AI Agent Cost, ROI and Reliability'
const BLOG_DESCRIPTION =
  'Field notes on running AI agents in production: what they cost, what they return and how to catch failures, with tested drills on evals, alerts and guardrails.'

export const metadata = genPageMetadata({
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  keywords: [
    'AI agent cost',
    'AI ROI',
    'agent observability blog',
    'Langfuse alternatives',
    'agent evals',
    'prompt management',
    'LLM cost tracking',
  ],
  canonicalUrl: 'https://openlit.io/blogs',
})

export default function BlogPage() {
  const posts = allCoreContent(sortPosts(allBlogs.filter((post) => !post.draft)))
  const published = posts.filter((post) => !post.draft)

  const pageSchema = createWebPageSchema(
    BLOG_TITLE,
    'https://openlit.io/blogs',
    BLOG_DESCRIPTION,
    [
      { name: 'Home', url: 'https://openlit.io' },
      { name: 'Blog', url: 'https://openlit.io/blogs' },
    ],
    {
      pageType: 'Blog',
    }
  )

  const listSchema = createItemListSchema({
    name: 'OpenLIT blog posts',
    url: 'https://openlit.io/blogs',
    description: BLOG_DESCRIPTION,
    items: published.slice(0, 30).map((post) => ({
      name: post.title,
      url: `${siteMetadata.siteUrl}/${post.path}`,
      description: post.summary,
    })),
  })

  const [latest, ...rest] = posts

  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <JsonLd data={createJsonLdGraph([pageSchema, listSchema])} />
      <PageHeader
        icon={<Newspaper />}
        title="Blog"
        actions={
          <ListSearch
            scope="blog-posts"
            label="Search the blog"
            placeholder="Search posts"
            empty="No posts match that. Try fewer or other words."
            clear="Clear the search"
            categories={{
              label: 'Filter by category',
              all: 'All categories',
              options: BLOG_CATEGORIES.filter((c) =>
                posts.some((p) => categoriesOf(p).includes(c.value))
              ).map(({ value, label }) => ({ value, label })),
            }}
          />
        }
      />

      <section
        aria-labelledby="blog-title"
        className="relative isolate overflow-hidden bg-fp-bg pb-[clamp(3rem,6cqi,5rem)] text-fp-ink"
      >
        <NightSky />
        <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-col items-center pt-[clamp(2rem,4.5cqi,4rem)] text-center">
          <h1
            id="blog-title"
            className="cv-h1 fp-rise text-[clamp(1.375rem,7.2cqi,2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]!"
          >
            <span className="block text-balance">OpenLIT Blog</span>{' '}
            <span
              className={`${pixelFont.className} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal [word-spacing:-0.4em]`}
            >
              Field notes
            </span>
          </h1>
          <p
            className="fp-rise mt-5 max-w-[40rem] text-pretty text-[15px] leading-relaxed text-fp-ink2 sm:text-[17px]"
            style={{ animationDelay: '60ms' }}
          >
            {BLOG_DESCRIPTION}
          </p>
        </div>
      </section>

      <Frame>
        <div id="blog-posts">
          <ListSearchStatus scope="blog-posts" />
          {latest ? (
            <div data-search={searchText(latest)} data-category={categoriesOf(latest).join(' ')}>
              <Block labelledBy="latest-title">
                <h2 id="latest-title" className="sr-only">
                  Latest post
                </h2>
                <FeaturedPost post={latest} />
              </Block>
            </div>
          ) : null}
          <div data-search-group>
            <Block closed className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="posts-title">
              <SectionHead id="posts-title" title="All posts" />
              <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <PostCard key={post.path} post={post} />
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
      </Frame>
    </div>
  )
}
