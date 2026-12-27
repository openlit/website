import { allBlogs } from 'contentlayer/generated'
import { buildLlmsTxt } from 'lib/llms/pages'
import { textResponse } from 'lib/llms/response'

export function GET() {
  return textResponse(buildLlmsTxt(allBlogs.filter((post) => !post.draft)), 'text/plain')
}
