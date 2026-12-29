import { buildLlmsFullTxt } from 'lib/llms/pages'
import { textResponse } from 'lib/llms/response'

// The same for every request, so it's built once per deploy.
export const dynamic = 'force-static'

export function GET() {
  return textResponse(buildLlmsFullTxt(), 'text/plain')
}
