import { MARKDOWN_NOT_FOUND_HEADERS, markdownNotFoundBody } from 'lib/agent/not-found-markdown'
import { allBlogs } from 'lib/posts'
import { postMarkdown } from 'lib/llms/blog'
import { getMarkdownBySlug, markdownSlugs } from 'lib/llms/pages'
import { textResponse } from 'lib/llms/response'

type Params = {
  params: Promise<{ slug?: string[] }>
}

// Every Markdown copy is built once per deploy. Anything else is a 404, written on request.
export const dynamic = 'force-static'

export function generateStaticParams() {
  const posts = allBlogs.filter((post) => !post.draft).map((post) => ['blogs', post.slug])
  return [...markdownSlugs(), ...posts].map((slug) => ({ slug }))
}

/** /blogs/<slug>: the post itself. */
function blogPost(slug: string[] = []) {
  if (slug[0] !== 'blogs') return null
  const name = slug.slice(1).join('/')
  const post = allBlogs.find((p) => p.slug === name && !p.draft)
  return post ? postMarkdown(post) : null
}

export async function GET(_request: Request, props: Params) {
  const params = await props.params
  const markdown = blogPost(params.slug) ?? getMarkdownBySlug(params.slug)
  if (!markdown) {
    const path = !params.slug || params.slug.length === 0 ? '/' : `/${params.slug.join('/')}`
    return new Response(markdownNotFoundBody(path), {
      status: 404,
      headers: MARKDOWN_NOT_FOUND_HEADERS,
    })
  }

  const slug = params.slug
  const htmlPath = !slug || slug.length === 0 ? '/' : `/${slug.join('/')}`.replace(/\.md$/, '')
  const canonicalUrl =
    htmlPath === '/' ? 'https://openlit.io/' : `https://openlit.io${htmlPath.replace(/\.md$/, '')}`

  return textResponse(markdown, 'text/markdown', { canonicalUrl })
}
