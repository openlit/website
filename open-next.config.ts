// OpenNext for Cloudflare: builds the Next app into a Worker (.open-next/).
// Every page is built once per deploy and served from the Worker's own files,
// so no storage is needed. That cache is read-only: don't use `revalidate`.
import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  // Cached pages are answered without starting Next's server: quicker, and less
  // Worker time. (Must go if a page ever uses partial prerendering.)
  enableCacheInterception: true,
})
