// Records the pixel size of every local image the blog posts reference, so the
// blog renderer can give each <img> a width and height (no layout shift while
// it loads). Runs before `next dev` and `next build`; the output is committed
// so type checks and editors work without a build.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const { imageSize } = require('next/dist/compiled/image-size')

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const blogDir = path.join(root, 'data/blogs')
const pattern = /(?:\]\(|src=["'])(\/static\/[^)"'\s]+\.(?:png|jpe?g|webp|gif|avif|svg))/gi

const sizes = {}
for (const file of readdirSync(blogDir).filter((name) => /\.mdx?$/.test(name))) {
  const text = readFileSync(path.join(blogDir, file), 'utf8')
  for (const [, src] of text.matchAll(pattern)) {
    const local = path.join(root, 'public', decodeURI(src))
    if (sizes[src] || !existsSync(local)) continue
    try {
      const { width, height } = imageSize(readFileSync(local))
      if (width && height) sizes[src] = { width, height }
    } catch {
      // Unreadable image: the renderer falls back to no width/height.
    }
  }
}

const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)))
const out = path.join(root, 'constants/blog-image-sizes.json')
const next = `${JSON.stringify(sorted, null, 2)}\n`
if (!existsSync(out) || readFileSync(out, 'utf8') !== next) writeFileSync(out, next)
console.log(`blog-image-sizes: ${Object.keys(sorted).length} images`)
