import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answerPrebuilt, type Prebuilt } from './prebuilt'

const site: Prebuilt = {
  headers: [
    { 'content-type': 'text/html; charset=utf-8', link: '</llms.txt>; rel="llms-txt"' },
    { 'content-type': 'text/markdown; charset=utf-8', vary: 'RSC, Accept' },
    { 'content-type': 'text/html; charset=utf-8', location: '/shorts/latest' },
  ],
  pages: {
    '/pricing': { body: 'html', headers: 0, rsc: 'flight', segments: { '/_tree': 'tree' } },
    '/pricing.md': { body: 'md', headers: 1 },
    '/llms.txt': { body: 'llms', headers: 1 },
    '/privacy-policy': { body: 'html', headers: 0, rsc: 'flight' },
    '/privacy.md': { body: 'md', headers: 1 },
    '/terms': { body: 'html', headers: 0, rsc: 'flight' },
    '/shorts': { status: 307, body: 'html', headers: 2, rsc: 'flight' },
    '/blogs/post': { body: 'html', headers: 0, rsc: 'flight' },
    '/blogs/post.md': { body: 'md', headers: 1 },
    '/markdown/blogs/post': { body: 'md', headers: 1 },
  },
  missing: { '': { body: '404', headers: 0 }, zh: { body: '404-zh', headers: 0 } },
  // As Next's build writes them (.next/routes-manifest.json).
  redirects: [
    {
      source: '/:path+/',
      regex: '^(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))/$',
      destination: '/:path+',
      statusCode: 308,
    },
    {
      source: '/about',
      regex: '^(?!/_next)/about(?:/)?$',
      destination: '/about-us',
      statusCode: 308,
    },
    {
      source: '/blog/:slug*',
      regex: '^(?!/_next)/blog(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))?(?:/)?$',
      destination: '/blogs/:slug*',
      statusCode: 308,
    },
  ],
  next: '^/cdn-cgi/|^/api(?:/(.+?))?(?:/)?$',
}
const files = new Set(['html', 'flight', 'tree', 'md', 'llms', '404', '404-zh'])
const assets = {
  async fetch(url: string) {
    const file = url.split('/').pop()!
    return files.has(file) ? new Response(file) : new Response('', { status: 404 })
  },
}
const ask = (path: string, headers: Record<string, string> = {}, method = 'GET', from = site) =>
  answerPrebuilt(new Request(`https://openlit.io${path}`, { method, headers }), assets, from)

test('a built page is sent with its headers and its ETag', async () => {
  for (const path of ['/pricing', '/pricing?utm_source=x']) {
    const page = await ask(path, { accept: 'text/html,*/*;q=0.8' })
    assert.equal(page?.status, 200)
    assert.equal(await page?.text(), 'html')
    assert.equal(page?.headers.get('etag'), '"html"')
    assert.match(page?.headers.get('link') ?? '', /llms\.txt/)
  }
  assert.equal(await (await ask('/pricing.md'))?.text(), 'md')
})

test('HEAD gets the headers and no body', async () => {
  const page = await ask('/pricing', {}, 'HEAD')
  assert.equal(page?.status, 200)
  assert.equal(page?.headers.get('etag'), '"html"')
  assert.equal(await page?.text(), '')
})

test('a page the browser already has is a 304, not a second download', async () => {
  for (const tag of ['"html"', 'W/"html"', '"old", W/"html"']) {
    const page = await ask('/pricing', { 'if-none-match': tag })
    assert.equal(page?.status, 304, tag)
    assert.equal(await page?.text(), '')
    assert.equal(page?.headers.get('etag'), '"html"')
  }
  assert.equal((await ask('/pricing', { 'if-none-match': '"old"' }))?.status, 200)
  // The page's data has its own tag, and a missing page is never "unchanged".
  assert.equal((await ask('/pricing', { rsc: '1', 'if-none-match': '"html"' }))?.status, 200)
  assert.equal((await ask('/nope', { 'if-none-match': '"404"' }))?.status, 404)
})

test('a click on a link gets the page data, not HTML', async () => {
  const data = await ask('/pricing', { rsc: '1' })
  assert.equal(await data?.text(), 'flight')
  assert.equal(data?.headers.get('content-type'), 'text/x-component')
  const part = { rsc: '1', 'next-router-segment-prefetch': '/_tree' }
  assert.equal(await (await ask('/pricing', part))?.text(), 'tree')
  assert.equal(await (await ask('/llms.txt', { rsc: '1' }))?.text(), 'llms')
  const unknown = { rsc: '1', 'next-router-segment-prefetch': '/nope' }
  assert.equal(await ask('/pricing', unknown), null)
})

test('a missing page is a real 404 in its language, and is not cached', async () => {
  for (const [path, body] of [
    ['/nope', '404'],
    ['/.env', '404'],
    ['/fr/pricing', '404'],
    ['/constructor', '404'],
    ['/zh/nope', '404-zh'],
  ]) {
    const page = await ask(path)
    assert.equal(page?.status, 404, path)
    assert.equal(await page?.text(), body)
    assert.match(page?.headers.get('cache-control') ?? '', /no-store/)
    assert.equal(page?.headers.get('etag'), null)
  }
})

test('an agent that asks for Markdown gets the built copy of a post', async () => {
  const markdown = { accept: 'text/markdown, text/html;q=0.9' }
  const post = await ask('/blogs/post', markdown)
  assert.equal(await post?.text(), 'md')
  assert.match(post?.headers.get('content-type') ?? '', /text\/markdown/)
  assert.match(post?.headers.get('vary') ?? '', /Accept/)
  assert.equal(await (await ask('/blogs/post.md', markdown))?.text(), 'md')
  assert.equal(await (await ask('/llms.txt', markdown))?.text(), 'llms')
  // The copy names the page it copies.
  for (const [path, canonical] of [
    ['/pricing', '<https://openlit.io/pricing>; rel="canonical"'],
    ['/pricing.md', '<https://openlit.io/pricing>; rel="canonical"'],
    ['/privacy-policy', '<https://openlit.io/privacy-policy>; rel="canonical"'],
    ['/privacy.md', '<https://openlit.io/privacy-policy>; rel="canonical"'],
  ]) {
    const page = await ask(path, markdown)
    assert.equal(await page?.text(), 'md', path)
    assert.ok(page?.headers.get('link')?.startsWith(canonical), path)
  }
  // A page without a copy is HTML, and a missing one a Markdown 404.
  assert.equal(await (await ask('/terms', markdown))?.text(), 'html')
  assert.equal(await (await ask('/zh/nope', markdown))?.text(), '404-zh')
  for (const path of ['/nope', '/nope.md', '/blogs/nope']) {
    const missing = await ask(path, markdown)
    assert.equal(missing?.status, 404, path)
    assert.match((await missing?.text()) ?? '', /^# Not found/)
    assert.equal(missing?.headers.get('x-robots-tag'), 'noindex')
  }
})

test('an address that moved is redirected, query and all', async () => {
  for (const [from, to] of [
    ['/about?x=1&y=%20a', '/about-us?x=1&y=%20a'],
    ['/About', '/about-us'],
    ['/blog', '/blogs'],
    ['/blog/a/b?q=1', '/blogs/a/b?q=1'],
    ['/pricing/', '/pricing'],
    ['/zh/pricing/', '/zh/pricing'],
  ]) {
    for (const method of ['GET', 'HEAD', 'POST']) {
      const answer = await ask(from, { accept: 'text/markdown' }, method)
      assert.equal(answer?.status, 308, from)
      assert.equal(answer?.headers.get('location'), to)
    }
  }
  const latest = await ask('/shorts')
  assert.equal(latest?.status, 307)
  assert.equal(latest?.headers.get('location'), '/shorts/latest')
})

test("a picture's old resized address leads to the picture", async () => {
  const old = (url: string) => `/_next/image?url=${encodeURIComponent(url)}&w=640&q=75`
  const answer = await ask(old('/static/images/blogs/a/header.webp'))
  assert.equal(answer?.status, 308)
  assert.equal(answer?.headers.get('location'), '/static/images/blogs/a/header.webp')
  // And to nothing else: not another site, not another part of this one.
  for (const url of [
    'https://example.com/a.png',
    '//example.com/a.png',
    '/static/../pricing',
    '',
  ]) {
    assert.equal((await ask(old(url)))?.status, 404, url)
  }
})

test('a form posted to a page or a missing one never starts Next', async () => {
  const page = await ask('/pricing', {}, 'POST')
  assert.equal(page?.status, 405)
  assert.equal(page?.headers.get('allow'), 'GET, HEAD')
  for (const path of ['/nope', '/_ignition/execute-solution', '/.env']) {
    assert.equal((await ask(path, {}, 'POST'))?.status, 404, path)
  }
})

test('what needs a decision is left to Next', async () => {
  // The API, images, odd spellings.
  for (const path of ['/api/v1/health', '/pricing%5C', '//pricing', '//example.com/', '/']) {
    assert.equal(await ask(path), null, path)
  }
  assert.equal(await ask('/nope', { rsc: '1' }), null)
  assert.equal(await ask('/api/v1/health', {}, 'POST'), null)
  assert.equal(await ask('/pricing', { 'next-action': 'x' }), null)
  assert.equal(await ask('/pricing', { cookie: '__prerender_bypass=x' }), null)
})

test('www is sent to the main address, on the same page', async () => {
  const www = (path: string, method = 'GET', headers = {}) =>
    answerPrebuilt(new Request(`https://www.openlit.io${path}`, { method, headers }), assets, site)
  for (const path of [
    '/',
    '/pricing?utm_source=x',
    '/nope',
    '/zh/pricing',
    '/api/x',
    '/robots.txt',
  ]) {
    for (const method of ['GET', 'HEAD']) {
      const answer = await www(path, method, { accept: 'text/markdown' })
      assert.equal(answer?.status, 308, path)
      assert.equal(answer?.headers.get('location'), `https://openlit.io${path}`)
    }
  }
  // Never the host someone typed into the path.
  const odd = await www('//example.com/x')
  assert.equal(odd?.headers.get('location'), 'https://openlit.io//example.com/x')
  assert.equal(await www('/api/waitlist', 'POST'), null)
})

test('workers.dev goes through the proxy, which adds noindex', async () => {
  const request = new Request('https://website.openlit.workers.dev/pricing')
  assert.equal(await answerPrebuilt(request, assets, site), null)
})

test('a file that is gone is left to Next, not an error', async () => {
  const from = { ...site, pages: { '/pricing': { body: 'gone', headers: 0 } } }
  assert.equal(await ask('/pricing', {}, 'GET', from), null)
})
