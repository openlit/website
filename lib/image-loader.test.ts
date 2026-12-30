import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resizedPath } from './image-loader'

test('a picture has one plain file for each width', () => {
  for (const [src, path] of [
    ['/static/images/blogs/a/header.webp', '/static/resized/640/blogs/a/header.webp'],
    ['/static/images/stack.png', '/static/resized/640/stack.png.webp'],
    [
      'https://i3.ytimg.com/vi/FOHvw6oZA6I/hq720.jpg?sqp=x',
      '/static/resized/640/youtube/FOHvw6oZA6I.webp',
    ],
  ]) {
    assert.equal(resizedPath(src, 640), path)
  }
})

test("a picture the build can't resize stops the build", () => {
  for (const src of ['https://example.com/a.png', '/static/other/a.png']) {
    assert.throws(() => resizedPath(src, 640), /can't resize/)
  }
})
