import { protectedResourceMetadata } from 'lib/agent/oauth-metadata'

export function GET() {
  return Response.json(protectedResourceMetadata(), {
    headers: {
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
