import { searchItems } from 'lib/search-index'

// What the site's search finds. The search dialog fetches it when someone heads for
// search (components/shell/site-search.tsx), so no page carries it. Built once per deploy.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(searchItems(), {
    headers: { 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' },
  })
}
