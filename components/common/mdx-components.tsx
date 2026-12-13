import Pre from './blog-code-block'
import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'
import CustomLink from './link'
import TableWrapper from '../table-wrapper'
import YoutubeEmbed from '../videos/youtube-embed'

export const components: MDXComponents = {
  Image,
  a: CustomLink,
  pre: Pre,
  table: TableWrapper,
  // <YoutubeEmbed videoId="..." title="..." /> in a post: a server-rendered player, no client JS.
  YoutubeEmbed,
}
