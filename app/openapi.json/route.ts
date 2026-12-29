import { buildOpenApiDocument } from 'lib/agent/openapi-document'

// The same for every request, so it's built once per deploy.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(buildOpenApiDocument(), {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'X-Robots-Tag': 'all',
    },
  })
}
