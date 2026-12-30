/*
 * next/image's loader (next.config.js). Pictures are resized once, when the site is
 * built (scripts/resize-images.mjs), so on the live site each one is a plain file.
 */

const LOCAL = '/static/images/'
const YOUTUBE = /^https:\/\/[\w-]+\.ytimg\.com\/vi\/([\w-]+)\//

/** Where the build puts the picture `src` at `width` pixels. */
export function resizedPath(src: string, width: number): string {
  const video = src.match(YOUTUBE)
  if (!video && !src.startsWith(LOCAL)) throw new Error(`The build can't resize ${src}`)
  const name = video ? `youtube/${video[1]}` : src.slice(LOCAL.length)
  return `/static/resized/${width}/${name.replace(/\.webp$/, '')}.webp`
}

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  // `next dev` shows the original; the width is only there so Next doesn't warn.
  if (process.env.NODE_ENV === 'development') return `${src}#${width}`
  return resizedPath(src, width)
}
