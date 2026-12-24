/* A server component: the list renders on the server, so no post data or
   Contentlayer index ships to the browser. */
import Image from 'next/image'
import { ArrowRightIcon } from 'lucide-react'
import { type CoreContent, coreContent, formatDate } from 'lib/content'
import { type Authors, allAuthors, type Blog } from 'contentlayer/generated'
import siteMetadata from 'data/siteMetadata'
import { CardLink } from '@/components/ui/card-link'
import { pixelFont } from '@/components/home/pixel-font'
import { Badge } from '@/components/ui/badge'
import { cn } from 'lib/utils'

/*
 * The blog's cards, in the home page's look: tiles divided by hairlines
 * (TileGrid's gaps), square images, pixel tags, white titles. The newest
 * post gets a wide tile of its own.
 */

const FALLBACK_IMAGE = '/static/images/twitter-card.png'

function byline(post: CoreContent<Blog>) {
  const slug = post.authors?.[0]
  const author = slug ? allAuthors.find((a) => a.slug === slug) : undefined
  return author ? coreContent(author as Authors).name : 'OpenLIT'
}

/*
 * The blog's categories: a short, fixed set the filter offers and the cards
 * show. A post's are worked out from its tags, slug and title, so a new post
 * lands in the right ones without anyone tagging it twice.
 */
export const BLOG_CATEGORIES = [
  {
    value: 'basics',
    label: 'Getting started',
    match: /pipeline|in-2-minutes|observability-with-openlit|getting.started|quickstart/,
  },
  {
    value: 'cost',
    label: 'Cost and ROI',
    match: /\b(cost|costs|roi|spend|pricing|budget)\b|cost-tracking/,
  },
  { value: 'agents', label: 'AI agents', match: /\bagents?\b|agentic|harness/ },
  {
    value: 'evals',
    label: 'Evals and quality',
    match: /eval|hallucinat|\brag\b|judge|grounding|experiment/,
  },
  { value: 'security', label: 'Security', match: /prompt.?injection|guardrail|security|controls/ },
  { value: 'incidents', label: 'Incidents', match: /incident|outage/ },
  { value: 'gpu', label: 'GPU and infra', match: /\bgpu\b|gpu-|nvidia|inference|ollama|fleet/ },
  {
    value: 'integrations',
    label: 'Integrations',
    match:
      /open-?webui|victoriametrics|oodle|typesafe|claude-code|claude code|codex|cursor|langfuse|browser-use|agno/,
  },
  {
    value: 'product',
    label: 'Product',
    match:
      /rule-engine|rule engine|prompt-hub|prompt hub|prompt versioning|dashboards?|otter|telemetry/,
  },
] as const

export type BlogCategory = (typeof BLOG_CATEGORIES)[number]['value']

export function categoriesOf(post: CoreContent<Blog>): BlogCategory[] {
  const text = [post.slug, post.title, ...(post.tags ?? [])].join(' ').toLowerCase()
  return BLOG_CATEGORIES.filter((c) => c.match.test(text)).map((c) => c.value)
}

const LABEL = Object.fromEntries(BLOG_CATEGORIES.map((c) => [c.value, c.label]))

/** The post's categories, as the site's quiet mono chips. */
function Tags({ post }: { post: CoreContent<Blog> }) {
  const shown = categoriesOf(post).slice(0, 2)
  if (!shown.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((c) => (
        <Badge as="li" key={c} className="text-[11px]">
          {LABEL[c]}
        </Badge>
      ))}
    </ul>
  )
}

/** What a search over the list matches a post on. */
export const searchText = (post: CoreContent<Blog>) =>
  [post.title, post.summary, byline(post), ...(post.tags ?? [])].join(' ')

function Meta({ post }: { post: CoreContent<Blog> }) {
  return (
    <span className="mt-auto flex items-center gap-2 pt-6 text-[13px] text-fp-ink3">
      <span>{byline(post)}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.date}>{formatDate(post.date, siteMetadata.locale)}</time>
    </span>
  )
}

/** The newest post: image beside the words, across the whole row. */
export function FeaturedPost({ post }: { post: CoreContent<Blog> }) {
  const image = post.images?.[0] ?? FALLBACK_IMAGE
  return (
    <CardLink
      href={`/${post.path}`}
      className="group grid items-center gap-8 bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8 md:grid-cols-12 md:gap-10"
    >
      <span className="block overflow-hidden border border-fp-line2 md:col-span-7">
        <Image
          src={image}
          alt=""
          width={1200}
          height={630}
          preload
          fetchPriority="high"
          sizes="(min-width: 1280px) 700px, (min-width: 768px) 55vw, 100vw"
          className="aspect-40/21 ease-(--ease-out) h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </span>
      <span className="flex h-full flex-col md:col-span-5">
        <span
          className={`${pixelFont.className} mb-4 inline-flex w-fit bg-[#fa7904] px-1.5 py-1 text-[9px] uppercase leading-none text-[#120c08]`}
        >
          Latest
        </span>
        <h2 className="mt-1 text-balance text-[clamp(1.375rem,2.4cqi,1.875rem)] font-medium leading-tight tracking-tight text-fp-ink">
          {post.title}
        </h2>
        <span className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-fp-ink2">
          {post.summary}
        </span>
        <span className="mt-5">
          <Tags post={post} />
        </span>
        <Meta post={post} />
        <span className="text-(--px-orange) mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium">
          Read article
          <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </span>
    </CardLink>
  )
}

/** One post in the grid. */
export function PostCard({ post, className }: { post: CoreContent<Blog>; className?: string }) {
  const image = post.images?.[0] ?? FALLBACK_IMAGE
  return (
    <CardLink
      href={`/${post.path}`}
      search={searchText(post)}
      category={categoriesOf(post).join(' ')}
      className={cn(
        'group flex flex-col bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8',
        className
      )}
    >
      <span className="mb-6 block overflow-hidden border border-fp-line2">
        <Image
          src={image}
          alt=""
          width={1200}
          height={630}
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="aspect-40/21 ease-(--ease-out) h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </span>
      <h3 className="flex items-start gap-2 text-[17px] font-medium leading-snug text-fp-ink">
        <span className="text-balance">{post.title}</span>
        <ArrowRightIcon className="mt-1 size-4 shrink-0 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
      </h3>
      <span className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-fp-ink2">
        {post.summary}
      </span>
      <span className="mt-4">
        <Tags post={post} />
      </span>
      <Meta post={post} />
    </CardLink>
  )
}
