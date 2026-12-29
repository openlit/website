import { API_CATALOG_TYPE, apiCatalog } from 'lib/agent/api-catalog'

// Served at /.well-known/api-catalog (rewrite in next.config.js), built once per deploy.
export const dynamic = 'force-static'

export function GET() {
  return new Response(JSON.stringify(apiCatalog()), {
    headers: {
      'Content-Type': API_CATALOG_TYPE,
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
