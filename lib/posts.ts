/**
 * The blog posts and authors, as scripts/content.mjs reads them from data/.
 */
import authors from '../.content/authors.json'
import blogs from '../.content/blogs.json'

export type Blog = {
  slug: string
  /** `blogs/<slug>`, the page's address without the site. */
  path: string
  filePath: string
  body: string
  title: string
  /** The search-result title, at most 50 characters (" | OpenLIT" follows). */
  seoTitle?: string
  date: string
  lastmod?: string
  tags: string[]
  draft?: boolean
  summary?: string
  images?: string | string[]
  authors?: string[]
  layout?: string
  canonicalUrl?: string
  readingTime: { minutes: number; words: number }
}

export type Authors = {
  slug: string
  path: string
  filePath: string
  body: string
  name: string
  avatar?: string
  occupation?: string
  company?: string
  email?: string
  twitter?: string
  linkedin?: string
  github?: string
}

export const allBlogs = blogs as Blog[]
export const allAuthors = authors as Authors[]
