import Image from 'next/image'
import { NewspaperIcon } from 'lucide-react'
import type { Authors } from 'contentlayer/generated'
import type { CoreContent } from 'lib/content'
import { ArticleBar, BarDot } from '@/components/shell/article-bar'
import siteMetadata from 'data/siteMetadata'

/* A blog post's title bar: back to the blog, who wrote it, when, how long. */

const day = (iso: string) =>
  new Date(iso).toLocaleDateString(siteMetadata.locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

export default function PostBar({
  authors,
  date,
  updated,
  minutes,
}: {
  authors: CoreContent<Authors>[]
  date: string
  updated?: string | null
  minutes?: number
}) {
  return (
    <ArticleBar
      back={{ href: '/blogs', label: 'Back to the blog' }}
      icon={<NewspaperIcon aria-hidden />}
      section="Blog"
    >
      <p className="flex items-center gap-2">
        <span className="flex -space-x-1.5">
          {authors.map((a) =>
            a.avatar ? (
              <Image
                key={a.name}
                src={a.avatar}
                width={20}
                height={20}
                alt=""
                className="size-5 rounded-full ring-2 ring-shell-bg"
              />
            ) : null
          )}
        </span>
        <span className="font-medium text-shell-fg">{authors.map((a) => a.name).join(', ')}</span>
      </p>
      <BarDot />
      <time dateTime={date}>{day(date)}</time>
      {updated ? (
        <>
          <BarDot />
          <span>
            Updated <time dateTime={updated}>{day(updated)}</time>
          </span>
        </>
      ) : null}
      {minutes ? (
        <>
          <BarDot />
          <span>{Math.max(1, Math.round(minutes))} min read</span>
        </>
      ) : null}
    </ArticleBar>
  )
}
