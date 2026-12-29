import { protectedResourceMetadata } from 'lib/agent/oauth-metadata'

// The same for every request, so it's built once per deploy.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(protectedResourceMetadata(), {
    headers: {
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
