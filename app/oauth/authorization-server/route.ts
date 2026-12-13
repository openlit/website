import { authorizationServerMetadata } from 'lib/agent/oauth-metadata'

export function GET() {
  return Response.json(authorizationServerMetadata(), {
    headers: {
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
