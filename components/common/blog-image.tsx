import type { ComponentPropsWithoutRef } from 'react'
import { getImageProps } from 'next/image'
import blogImageSizes from 'constants/blog-image-sizes.json'
import { cn } from 'lib/utils'

const SIZES: Record<string, { width: number; height: number }> = blogImageSizes

type ImgProps = ComponentPropsWithoutRef<'img'>

/** The article column is at most 768px wide (prose in post-layout). */
const ARTICLE_SIZES = '(min-width: 800px) 768px, 100vw'

/** Raster files the build resizes (SVG and GIF stay as they are). */
const OPTIMIZABLE = /\.(png|jpe?g|webp|avif)$/i

/**
 * Renderer for Markdown images in blog posts.
 *
 * - Width and height come from constants/blog-image-sizes.json, so the
 *   browser reserves the right space before the file arrives (no layout shift).
 * - Local PNG/JPEG/WebP files are resized by the build (lib/image-loader.ts), as
 *   the cards and the post hero are: the browser gets a WebP sized to the column.
 * - `heroSrc` is the post's first image when it is near the top (see
 *   priorityBodyImage in the blog page): the likely LCP element, so it loads
 *   eagerly with fetchpriority="high". Every other image is lazy.
 */
export function createBlogImage(heroSrc?: string) {
  return function BlogImage({ src, alt, title, className, ...rest }: ImgProps) {
    const key = typeof src === 'string' ? src : ''
    const size = SIZES[key]
    const isHero = Boolean(heroSrc && key === heroSrc)
    const loading = isHero ? 'eager' : 'lazy'
    const fetchPriority = isHero ? 'high' : undefined

    if (size && key.startsWith('/') && OPTIMIZABLE.test(key)) {
      const { props } = getImageProps({
        src: key,
        alt: alt ?? '',
        width: size.width,
        height: size.height,
        sizes: ARTICLE_SIZES,
        loading,
        fetchPriority,
      })
      return (
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
        <img
          {...props}
          title={title || undefined}
          decoding="async"
          className={cn('h-auto max-w-full', className)}
          style={undefined}
        />
      )
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...rest}
        src={src}
        alt={alt ?? ''}
        title={title || undefined}
        width={size?.width}
        height={size?.height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={cn('h-auto max-w-full', className)}
      />
    )
  }
}
