import { ReactNode } from 'react'
import type { CoreContent } from 'lib/content'
import type { Blog, Authors } from 'contentlayer/generated'
import Link from '@/components/common/link'
import siteMetadata from 'data/siteMetadata'
import { Badge } from '@/components/ui/badge'
import PostFooter from './post-footer'
import PostAuthor from './post-author'
import Image from 'next/image'

const editUrl = (path) => `${siteMetadata.siteRepo}/blob/main/data/${path}`

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { filePath, title, tags, images, layout } = content
  const displayImage = images && images.length > 0 ? images[0] : '/static/images/twitter-card.png'

  return (
    <article>
      <header className="pb-8 pt-4 sm:pt-6">
        <div className="space-y-1 text-center">
          {layout === 'PostBanner' && (
            <div className="w-full">
              <div className="relative -mx-6 mt-6 md:-mx-8 2xl:-mx-24">
                <div className="aspect-2/1 relative w-full">
                  <Image
                    src={displayImage}
                    alt={title}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}
          <h1 className="text-balance text-3xl font-extrabold leading-9 tracking-tight text-stone-950 dark:text-white sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
            {title}
          </h1>
        </div>
      </header>
      <div className="border-t border-stone-200 pb-4 dark:border-stone-800 xl:grid xl:grid-cols-4 xl:gap-x-6">
        <div className="xl:col-span-4 xl:row-span-2 xl:pb-4">
          <div className="prose max-w-none pb-4 pt-10 dark:prose-invert">{children}</div>

          <div className="pb-2 pt-2 text-sm text-stone-700 dark:text-stone-300">
            <Link href={editUrl(filePath)}>
              <strong>View on GitHub</strong>
            </Link>
          </div>
          <div className="flex flex-wrap gap-4">
            {tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      </div>
      <PostAuthor authorDetails={authorDetails} />
      <PostFooter prev={prev} next={next} />
    </article>
  )
}
