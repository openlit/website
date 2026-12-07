import TOCInline from 'pliny/ui/TOCInline'
import Pre from 'pliny/ui/Pre'
import BlogNewsletterForm from 'pliny/ui/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'
import CustomLink from './link'
import TableWrapper from '../table-wrapper'
import YoutubeEmbed from '../videos/youtube-embed'

export const components: MDXComponents = {
  Image,
  TOCInline,
  a: CustomLink,
  pre: Pre,
  table: TableWrapper,
  BlogNewsletterForm,
  // <YoutubeEmbed videoId="..." title="..." /> in a post: a server-rendered player, no client JS.
  YoutubeEmbed,
}
