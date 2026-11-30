/**
 * Cloudflare Pages serves every deployment on its own subdomain:
 * <hash>.<project>.pages.dev and <branch>.<project>.pages.dev. Google indexed
 * some of these and ranked them for brand queries next to openlit.io, despite
 * their canonical tags pointing at openlit.io. They get a noindex header.
 *
 * Only preview subdomains match. openlit.io and the bare <project>.pages.dev
 * production host do not, so a proxy that fetches production through
 * pages.dev never passes noindex on to openlit.io.
 */
export function isPreviewHost(host: string | null | undefined): boolean {
  if (!host) return false
  const name = host.toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
  if (!name.endsWith('.pages.dev')) return false
  return name.split('.').length > 3
}

export const PREVIEW_ROBOTS = 'noindex, nofollow'
