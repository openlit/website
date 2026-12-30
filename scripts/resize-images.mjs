// Makes the resized pictures the built pages ask for (lib/image-loader.ts), as WebP in
// public/static/resized. Runs after `next build`, so it makes only what a page uses.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

const PAGES = '.next/server/app'
const IMAGES = 'public/static/images'
const RESIZED = 'public/static/resized'

const filesIn = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true })
        .map((file) => path.join(dir, file))
        .filter((file) => statSync(file).isFile())
    : []

/** A video's thumbnail, the widest YouTube has. */
async function thumbnail(id) {
  for (const name of ['hq720', 'hq720', 'hqdefault']) {
    const answer = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`, {
      signal: AbortSignal.timeout(15000),
    }).catch(() => null)
    if (answer?.ok) return Buffer.from(await answer.arrayBuffer())
  }
  throw new Error(`No thumbnail for the video ${id}`)
}

/** The original of a resized picture: name.webp is made from name.webp, .png or .jpg. */
function original(name) {
  const found = ['', '.webp'].map((end) => path.join(IMAGES, name + end)).find(existsSync)
  if (!found) throw new Error(`A page shows ${name}, which isn't in ${IMAGES}`)
  return found
}

const wanted = new Set()
for (const page of filesIn(PAGES).filter((file) => file.endsWith('.html'))) {
  // Whole addresses only: the page's data can be cut in the middle of one.
  const urls = readFileSync(page, 'utf8').matchAll(
    /\/static\/resized\/\d+\/[^\s"\\]+\.webp(?=[\s"\\])/g
  )
  for (const [url] of urls) {
    wanted.add(path.join('public', decodeURI(url)))
  }
}
for (const file of filesIn(RESIZED)) if (!wanted.has(file)) rmSync(file)

const work = [...wanted]
let made = 0
async function resize() {
  for (let file = work.pop(); file; file = work.pop()) {
    const [, width, name] = path.relative('.', file).match(/resized\/(\d+)\/(.+)\.webp$/)
    const video = name.match(/^youtube\/(.+)$/)
    const source = video ? null : original(name)
    if (existsSync(file) && (video || statSync(file).mtimeMs > statSync(source).mtimeMs)) continue
    mkdirSync(path.dirname(file), { recursive: true })
    await sharp(source ?? (await thumbnail(video[1])))
      .resize({ width: Number(width), withoutEnlargement: true })
      .webp({ quality: 75, effort: 6 })
      .toFile(file)
    made++
  }
}
await Promise.all(Array.from({ length: availableParallelism() }, resize))
console.log(`resize-images: ${wanted.size} pictures, ${made} new`)
