/**
 * Date the homepage copy was last reviewed. Feeds the homepage WebPage
 * `dateModified`, the visible "Updated" line, and the sitemap lastmod.
 * Bump it only when homepage content actually changes.
 */
export const HOME_UPDATED = '2026-12-30'

/** Last real content change to data/comparisons.ts (the /compare/* pages). */
export const COMPARE_UPDATED = '2026-12-29'

/** The dates printed on /privacy-policy and /terms (`updated` in their data files). */
export const LEGAL_UPDATED = '2025-03-09'

/**
 * The day the rebuilt site went live: the sitemap's lastmod for pages that print no date
 * of their own (pricing, about, contact, the sandbox) and the least for the blog and video
 * lists. A page whose copy changes later gets a date of its own.
 */
export const REBUILT = '2026-12-29'
