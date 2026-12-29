// OpenNext for Cloudflare: builds the Next app into a Worker (.open-next/).
// Every page is built once per deploy and served from the Worker's own files,
// so no storage is needed. That cache is read-only: don't use `revalidate`.
import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Next tries to save each 404 it renders, and the read-only cache logs an error
// every time. Bots ask for missing pages all day, so skip the save instead.
const readOnlyCache: typeof staticAssetsIncrementalCache = Object.assign(
  Object.create(staticAssetsIncrementalCache),
  { set: async () => {} }
)

export default defineCloudflareConfig({
  incrementalCache: readOnlyCache,
  // Cached pages are answered without starting Next's server: quicker, and less
  // Worker time. (Must go if a page ever uses partial prerendering.)
  enableCacheInterception: true,
})
