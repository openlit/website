import { API_CATALOG_TYPE, apiCatalog } from 'lib/agent/api-catalog'

// Served at /.well-known/api-catalog (rewrite in next.config.js).
export function GET() {
  return new Response(JSON.stringify(apiCatalog()), {
    headers: {
      'Content-Type': API_CATALOG_TYPE,
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

export function HEAD() {
  return new Response(null, {
    headers: {
      'Content-Type': API_CATALOG_TYPE,
      Link: '<https://openlit.io/.well-known/api-catalog>; rel="api-catalog"',
    },
  })
}
