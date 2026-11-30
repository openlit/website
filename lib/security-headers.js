// Security headers for every openlit.io response. One source of truth, used by
// middleware.ts (the only place that reaches rendered pages on Cloudflare
// Pages, since next-on-pages does not apply next.config.js `headers()` to
// them) and by next.config.js (for `next start` and any other host).
//
// CommonJS so next.config.js can require() it.

/**
 * Content-Security-Policy, by directive. Every third-party origin listed is
 * used by the site today; add new ones here when you add an embed or API.
 *
 * - 'unsafe-inline' scripts: Next.js App Router inlines its RSC payload and
 *   bootstrap scripts, and the site inlines JSON-LD, the theme script, and the
 *   gtag init. Moving to nonces needs per-request nonce plumbing through the
 *   root layout; until then inline scripts stay allowed.
 * - 'wasm-unsafe-eval': the Rive runtime compiles its WebAssembly. Plain
 *   'unsafe-eval' (JavaScript eval) is not needed and is not allowed.
 */
const CSP_DIRECTIVES = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    "'wasm-unsafe-eval'",
    'https://www.googletagmanager.com', // Google Analytics (gtag.js)
    'https://www.youtube.com', // YouTube IFrame Player API (Shorts feed)
  ],
  'style-src': ["'self'", "'unsafe-inline'"],
  // Blog and video thumbnails come from many hosts (ytimg, GitHub, Medium...).
  'img-src': ["'self'", 'data:', 'blob:', 'https:'],
  'font-src': ["'self'", 'data:'],
  'media-src': [
    "'self'",
    'https://openlit.io', // demo video, referenced by absolute URL
    'https://mintlify.s3.us-west-1.amazonaws.com', // hero stage videos
    'https://mintcdn.com',
  ],
  'connect-src': [
    "'self'",
    'https://www.google-analytics.com',
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    'https://www.googletagmanager.com',
    'https://api.github.com', // star and contributor counts
    'https://api.npmjs.org', // npm download count
    'https://static.pepy.tech', // PyPI download count
  ],
  'frame-src': ['https://www.youtube.com', 'https://www.youtube-nocookie.com'],
  'worker-src': ["'self'", 'blob:'],
  'manifest-src': ["'self'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  // Nobody may frame openlit.io (clickjacking). X-Frame-Options covers
  // browsers that predate frame-ancestors.
  'frame-ancestors': ["'none'"],
  'upgrade-insecure-requests': [],
}

const contentSecurityPolicy = Object.entries(CSP_DIRECTIVES)
  .map(([directive, sources]) => [directive, ...sources].join(' '))
  .join('; ')

/** Header name to value, applied to every response. */
const SECURITY_HEADERS = {
  // One year, all subdomains. Not 'preload': submitting to the browser preload
  // list commits every openlit.io subdomain to HTTPS permanently.
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Content-Security-Policy': contentSecurityPolicy,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
}

module.exports = { SECURITY_HEADERS, CSP_DIRECTIVES }
