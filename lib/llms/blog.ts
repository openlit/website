const SITE = 'https://openlit.io'

/** What a post's Markdown copy and its line in llms.txt need. */
export type Post = {
  slug: string
  title: string
  summary?: string
  date: string
  lastmod?: string
  body: { raw: string }
}

const day = (date: string) => date.slice(0, 10)

/** A blog post as Markdown (/blogs/<slug>.md): the post as written, its images and links absolute. */
export function postMarkdown(post: Post) {
  const body = post.body.raw
    .replace(/(\]\()\/(?!\/)/g, `$1${SITE}/`)
    .replace(
      /<YoutubeEmbed\b[^>]*?videoId="([^"]+)"[^>]*?\/>/g,
      'Video: https://www.youtube.com/watch?v=$1'
    )
    .trim()
  return [
    `# ${post.title}`,
    `Published: ${day(post.date)} · Last updated: ${day(post.lastmod || post.date)}`,
    post.summary && `> ${post.summary}`,
    body,
    `Source: ${SITE}/blogs/${post.slug}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

/** llms.txt's list of posts, newest first. */
export const postLinks = (posts: Post[]) =>
  [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => `- [${p.title}](${SITE}/blogs/${p.slug}.md)`)
    .join('\n')
