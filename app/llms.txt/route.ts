import { buildLlmsTxt } from 'lib/llms/pages'
import { textResponse } from 'lib/llms/response'

export function GET() {
  return textResponse(buildLlmsTxt(), 'text/plain')
}
