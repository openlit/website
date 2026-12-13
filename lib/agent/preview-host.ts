/**
 * Cloudflare Pages serves every deployment on its own subdomain:
 * <hash>.<project>.pages.dev and <branch>.<project>.pages.dev. Google indexed
 * some of these and ranked them for brand queries next to openlit.io, despite
 * their canonical tags pointing at openlit.io. They get a noindex header.
 *
 * Only preview subdomains match. openlit.io and the bare <project>.pages.dev
 * production host do not, so a proxy that fetches production through
 * pages.dev never passes noindex on to openlit.io.
 *
 * The site now runs as a Cloudflare Worker (OpenNext). Its workers.dev
 * hosts, <worker>.<account>.workers.dev and each preview version's
 * <version>-<worker>.<account>.workers.dev, are never the canonical site
 * (openlit.io is the Worker's custom domain), so all of them get noindex.
 */
export function isPreviewHost(host: string | null | undefined): boolean {
  if (!host) return false
  const name = host.toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
  if (name.endsWith('.workers.dev')) return true
  if (!name.endsWith('.pages.dev')) return false
  return name.split('.').length > 3
}

export const PREVIEW_ROBOTS = 'noindex, nofollow'
