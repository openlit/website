import type { ComponentPropsWithoutRef } from 'react'
import blogImageSizes from 'constants/blog-image-sizes.json'

const SIZES: Record<string, { width: number; height: number }> = blogImageSizes

type ImgProps = ComponentPropsWithoutRef<'img'>

/**
 * Renderer for Markdown images in blog posts.
 *
 * - Width and height come from constants/blog-image-sizes.json, so the
 *   browser reserves the right space before the file arrives (no layout shift).
 * - `heroSrc` is the post's first image when it is near the top (see
 *   priorityBodyImage in the blog page): the likely LCP element, so it loads
 *   eagerly with fetchpriority="high". Every other image is lazy.
 */
export function createBlogImage(heroSrc?: string) {
  return function BlogImage({ src, alt, title, ...rest }: ImgProps) {
    const key = typeof src === 'string' ? src : ''
    const size = SIZES[key]
    const isHero = Boolean(heroSrc && key === heroSrc)

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...rest}
        src={src}
        alt={alt ?? ''}
        title={title || undefined}
        width={size?.width}
        height={size?.height}
        loading={isHero ? 'eager' : 'lazy'}
        // Lowercase attribute: React 18.2 does not know the fetchPriority prop.
        {...(isHero ? { fetchpriority: 'high' } : {})}
        decoding="async"
        className="h-auto max-w-full"
      />
    )
  }
}
