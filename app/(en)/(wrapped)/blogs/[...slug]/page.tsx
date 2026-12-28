import { components } from '@/components/common/mdx-components'
import { createBlogImage } from '@/components/common/blog-image'
import { SafeMdxRenderer } from 'safe-mdx'
import { mdxParse } from 'safe-mdx/parse'
import { sortPosts, coreContent, allCoreContent } from 'lib/content'
import { allBlogs, allAuthors } from 'lib/posts'
import type { Authors, Blog } from 'lib/posts'
import PostBar from '@/layouts/post-bar'
import PostLayout from '@/layouts/post-layout'
import { Metadata } from 'next'
import siteMetadata from 'data/siteMetadata'
import { notFound } from 'next/navigation'
import {
  createAuthorPersonSchema,
  createJsonLdGraph,
  createWebPageSchema,
  personIdForAuthor,
  SCHEMA_IDS,
} from '@/components/structuredData'
import JsonLd from '@/components/json-ld'

/** Characters of Markdown before an image is assumed to be below the fold. */
const ABOVE_FOLD_CHARS = 1500

/**
 * The body image to load first: the post's first image, when it sits near
 * the top of the Markdown. Picked by position, not by matching frontmatter
 * `images[0]`, because some posts use a different URL (e.g. another resize)
 * for the same picture. Posts with a PostBanner already prioritize the banner.
 */
function priorityBodyImage(raw: string, layout?: string) {
  if (layout === 'PostBanner') return undefined
  const match = raw.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)|<img\s[^>]*?src=["']([^"']+)["']/)
  if (!match || match.index === undefined || match.index > ABOVE_FOLD_CHARS) return undefined
  return match[1] || match[2]
}

// Posts by "OpenLIT" are written by the organization, not a person.
const ORG_AUTHOR_SLUG = 'OpenLIT'

function resolveAuthors(slugs: string[]) {
  return slugs
    .map((slug) => allAuthors.find((p) => p.slug === slug))
    .filter((author): author is Authors => Boolean(author))
    .map((author) => coreContent(author))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata | undefined> {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((p) => p.slug === slug)
  const authorList = post?.authors || ['default']
  const authorDetails = resolveAuthors(authorList)
  if (!post) {
    return
  }

  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  const authors = authorDetails.map((author) => author.name)
  let imageList = [siteMetadata.socialBanner]
  if (post.images) {
    imageList = typeof post.images === 'string' ? [post.images] : post.images
  }
  const ogImages = imageList.map((img) => {
    return {
      url: img.includes('http') ? img : siteMetadata.siteUrl + img,
    }
  })

  const postUrl = post.canonicalUrl || `${siteMetadata.siteUrl}/${post.path}`

  const title = post.seoTitle || post.title
  return {
    title,
    description: post.summary,
    alternates: {
      canonical: postUrl,
      types: { 'text/markdown': `${siteMetadata.siteUrl}/${post.path}.md` },
    },
    openGraph: {
      title,
      description: post.summary,
      siteName: siteMetadata.title,
      locale: 'en_US',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url: postUrl,
      images: ogImages,
      authors: authors.length > 0 ? authors : [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.summary,
      images: imageList,
    },
  }
}

export const generateStaticParams = async () => {
  // Drafts get no page.
  const paths = allBlogs.filter((p) => !p.draft).map((p) => ({ slug: p.slug.split('/') }))

  return paths
}

export default async function Page(props: { params: Promise<{ slug: string[] }> }) {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  // Filter out drafts in production
  const sortedCoreContents = allCoreContent(sortPosts(allBlogs))
  const postIndex = sortedCoreContents.findIndex((p) => p.slug === slug)
  if (postIndex === -1) {
    return notFound()
  }

  const prev = sortedCoreContents[postIndex + 1]
  const next = sortedCoreContents[postIndex - 1]
  const post = allBlogs.find((p) => p.slug === slug) as Blog
  const authorList = post?.authors || ['default']
  const authorDetails = resolveAuthors(authorList)
  const mainContent = coreContent(post)
  const url = `${siteMetadata.siteUrl}/${post.path}`
  const image = Array.isArray(post.images) ? post.images[0] : siteMetadata.socialBanner
  const jsonLd = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    datePublished: post.date,
    dateModified: post.lastmod || post.date,
    description: post.summary,
    image: image.startsWith('http') ? image : `${siteMetadata.siteUrl}${image}`,
    url,
    inLanguage: 'en-US',
    wordCount: post.readingTime.words,
    ...(post.tags.length > 0 && { keywords: post.tags.join(', ') }),
    author: authorDetails.map((author) => ({
      '@id':
        author.slug === ORG_AUTHOR_SLUG
          ? SCHEMA_IDS.org
          : personIdForAuthor(author.slug, author.name),
    })),
    publisher: { '@id': SCHEMA_IDS.org },
    isPartOf: { '@id': SCHEMA_IDS.website },
    about: { '@id': SCHEMA_IDS.software },
    mainEntityOfPage: { '@id': `${url}#webpage` },
  }

  const authorNodes = authorDetails
    .filter(
      (author) =>
        author.slug !== ORG_AUTHOR_SLUG &&
        personIdForAuthor(author.slug, author.name) !== SCHEMA_IDS.founder
    )
    .map(createAuthorPersonSchema)

  const breadcrumbSchema = createWebPageSchema(
    post.title,
    `${siteMetadata.siteUrl}/${post.path}`,
    post.summary || '',
    [
      { name: 'Home', url: 'https://openlit.io' },
      { name: 'Blog', url: 'https://openlit.io/blogs' },
      { name: post.title, url: `${siteMetadata.siteUrl}/${post.path}` },
    ],
    {
      fields: {
        mainEntity: { '@id': `${siteMetadata.siteUrl}/${post.path}#article` },
      },
    }
  )

  const updated =
    post.lastmod && post.lastmod.slice(0, 10) > post.date.slice(0, 10) ? post.lastmod : null

  return (
    <>
      <PostBar
        authors={authorDetails}
        date={post.date}
        updated={updated}
        minutes={post.readingTime.minutes}
      />
      <div className="w-full px-4 md:mx-auto md:max-w-[70%] md:pl-8 md:pr-4">
        <section className="relative py-6">
          <JsonLd data={createJsonLdGraph([jsonLd, ...authorNodes, breadcrumbSchema])} />
          <PostLayout content={mainContent} authorDetails={authorDetails} next={next} prev={prev}>
            {null}
            <SafeMdxRenderer
              markdown={post.body}
              mdast={mdxParse(post.body)}
              components={{
                ...components,
                img: createBlogImage(priorityBodyImage(post.body, post.layout)),
              }}
            />
          </PostLayout>
        </section>
      </div>
    </>
  )
}
