/**
 * The Worker's workers.dev hosts, <worker>.<account>.workers.dev and each
 * preview version's <version>-<worker>.<account>.workers.dev, are never the
 * canonical site (openlit.io is the Worker's custom domain), so all of them
 * get a noindex header.
 */
export function isPreviewHost(host: string | null | undefined): boolean {
  if (!host) return false
  const name = host.toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
  return name.endsWith('.workers.dev')
}

export const PREVIEW_ROBOTS = 'noindex, nofollow'
