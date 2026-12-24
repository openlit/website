// OpenNext for Cloudflare: builds the Next app into a Worker (.open-next/).
// Pages are cached in R2; the video pages revalidate on a timer, and the
// memory queue runs those revalidations inside the Worker.
import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache'
import memoryQueue from '@opennextjs/cloudflare/overrides/queue/memory-queue'

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: memoryQueue,
  // Cached pages are answered without starting Next's server: quicker, and less
  // Worker time. (Must go if a page ever uses partial prerendering.)
  enableCacheInterception: true,
})
