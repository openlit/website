import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answerImage } from './image-cache.ts'

function setup(status = 200) {
  const kept = new Map<string, Response>()
  const work: Promise<unknown>[] = []
  let resized = 0
  const ask = async (path: string, accept = 'image/avif,image/webp,*/*', method = 'GET') => {
    const answer = await answerImage(
      new Request(`https://openlit.io${path}`, { method, headers: { accept } }),
      {
        match: async (key) => kept.get(key)?.clone(),
        put: async (key, response) => void kept.set(key, response),
      },
      { waitUntil: (promise) => void work.push(promise) },
      async () => new Response(`image ${++resized}`, { status, headers: { vary: 'Accept' } })
    )
    await Promise.all(work)
    return answer
  }
  return { ask, kept, resized: () => resized }
}
const LOGO = '/_next/image?url=%2Flogo.png&w=48&q=75'

test('an image is resized once, then kept for a week', async () => {
  const { ask, resized } = setup()
  for (const path of [LOGO, LOGO, `${LOGO}&utm_source=x`]) {
    const image = await ask(path)
    assert.equal(await image?.text(), 'image 1')
    assert.equal(image?.headers.get('cache-control'), 'public, max-age=604800')
  }
  assert.equal(resized(), 1)
})

test('each size and format is its own image', async () => {
  const { ask, resized } = setup()
  await ask(LOGO)
  await ask(LOGO, 'image/webp,*/*')
  await ask(LOGO, '*/*')
  await ask(LOGO.replace('w=48', 'w=96'))
  assert.equal(resized(), 4)
})

test('an error is not kept, and other requests are left alone', async () => {
  const { ask, kept } = setup(400)
  const failed = await ask(LOGO)
  assert.equal(failed?.status, 400)
  assert.equal(failed?.headers.get('cache-control'), null)
  assert.equal(kept.size, 0)
  assert.equal(await ask('/pricing'), null)
  assert.equal(await ask(LOGO, '*/*', 'HEAD'), null)
})
