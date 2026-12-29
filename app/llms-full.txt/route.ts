import { buildLlmsFullTxt } from 'lib/llms/pages'
import { textResponse } from 'lib/llms/response'

export function GET() {
  return textResponse(buildLlmsFullTxt(), 'text/plain')
}
