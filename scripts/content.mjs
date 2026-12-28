// Reads the blog posts and authors (data/blogs, data/authors): front matter plus the
// Markdown as written, which safe-mdx renders. Runs after `yarn install`, and before type checks,
// `next dev` and `next build`; lib/posts.ts gives the output its types.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import readingTime from 'reading-time'
import { parse } from 'yaml'

const root = path.resolve(import.meta.dirname, '..')

function read(folder) {
  return readdirSync(path.join(root, 'data', folder))
    .filter((file) => file.endsWith('.mdx'))
    .sort()
    .map((file) => {
      const filePath = `${folder}/${file}`
      const text = readFileSync(path.join(root, 'data', filePath), 'utf8')
      const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
      if (!match) throw new Error(`data/${filePath}: no front matter`)
      const body = text.slice(match[0].length)
      const slug = file.slice(0, -'.mdx'.length)
      return { ...parse(match[1]), slug, path: `${folder}/${slug}`, filePath, body }
    })
}

const posts = read('blogs').map((post) => {
  const iso = (key) => {
    const date = new Date(post[key])
    if (Number.isNaN(date.getTime())) throw new Error(`data/${post.filePath}: bad ${key}`)
    return date.toISOString()
  }
  if (!post.title) throw new Error(`data/${post.filePath}: no title`)
  return {
    ...post,
    date: iso('date'),
    ...(post.lastmod && { lastmod: iso('lastmod') }),
    tags: post.tags ?? [],
    readingTime: readingTime(post.body),
  }
})

mkdirSync(path.join(root, '.content'), { recursive: true })
for (const [name, value] of Object.entries({ blogs: posts, authors: read('authors') })) {
  writeFileSync(path.join(root, '.content', `${name}.json`), JSON.stringify(value))
}
console.log(`content: ${posts.length} posts`)
