const { withContentlayer } = require('next-contentlayer2')
const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare')

// Gives `next dev` the Cloudflare bindings (wrangler.jsonc) the Worker has.
initOpenNextCloudflareForDev()
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.youtube.com https://www.youtube-nocookie.com;
  style-src 'self' 'unsafe-inline';
  img-src * blob: data:;
  media-src 'self' *.s3.amazonaws.com *.s3.us-west-1.amazonaws.com openlit.io docs.openlit.io mintcdn.com;
  connect-src *;
  font-src 'self';
  frame-src openlit.io story.screenspace.io https://www.youtube.com https://www.youtube-nocookie.com;
  frame-ancestors 'none';
`

const securityHeaders = [
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Feature-Policy
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  {
    key: 'X-Llms-Txt',
    value: 'https://openlit.io/llms.txt',
  },
  {
    key: 'Link',
    value:
      '<https://openlit.io/llms.txt>; rel="llms-txt", <https://openlit.io/llms-full.txt>; rel="llms-full-txt", <https://openlit.io/.well-known/api-catalog>; rel="api-catalog"',
  },
]

/** @returns {import('next').NextConfig} */
module.exports = () => {
  const plugins = [withContentlayer, withBundleAnalyzer]
  return plugins.reduce((acc, next) => next(acc), {
    reactStrictMode: true,
    images: {
      formats: ['image/avif', 'image/webp'],
      // Resized images are kept a week (4 hours by default): fewer paid resizes,
      // faster repeat visits. A changed picture needs a new file name.
      minimumCacheTTL: 604800,
      remotePatterns: [
        // The videos page's lead thumbnail (components/videos/video-card.tsx).
        { protocol: 'https', hostname: '*.ytimg.com', pathname: '/vi/**' },
        {
          protocol: 'https',
          hostname: 'github.com',
        },
        {
          protocol: 'https',
          hostname: 'miro.medium.com',
        },
        {
          protocol: 'https',
          hostname: 'i.ytimg.com',
        },
        {
          protocol: 'https',
          hostname: 'img.youtube.com',
        },
      ],
    },
    async redirects() {
      return [
        { source: '/blog', destination: '/blogs', permanent: true },
        { source: '/blog/:slug*', destination: '/blogs/:slug*', permanent: true },
        // Duplicate URLs: redirect to the canonical page so only one is indexed.
        { source: '/about', destination: '/about-us', permanent: true },
        { source: '/privacy', destination: '/privacy-policy', permanent: true },
        // Retired pages: Enterprise Edition is a plan on /pricing; the harness
        // engineering pillar and the glossary go to the guides.
        { source: '/enterprise', destination: '/pricing', permanent: true },
        { source: '/enterprise.md', destination: '/pricing.md', permanent: true },
        { source: '/agent-harness-engineering', destination: '/guides', permanent: true },
        { source: '/agent-harness-engineering.md', destination: '/guides.md', permanent: true },
        { source: '/glossary.md', destination: '/guides.md', permanent: true },
        { source: '/glossary/:slug.md', destination: '/guides.md', permanent: true },
        { source: '/glossary', destination: '/guides', permanent: true },
        { source: '/glossary/:slug*', destination: '/guides', permanent: true },
        // Renamed guide.
        ...['', '/zh', '/vi', '/ko', '/ja', '/es', '/ar', '/ur'].flatMap((prefix) =>
          ['', '.md'].map((ext) => ({
            source: `${prefix}/guides/best-open-source-llm-observability-tools${ext}`,
            destination: `${prefix}/guides/best-self-hosted-llm-observability-tools${ext}`,
            permanent: true,
          }))
        ),
      ]
    },
    async rewrites() {
      return [
        {
          source: '/.well-known/oauth-authorization-server',
          destination: '/oauth/authorization-server',
        },
        {
          source: '/.well-known/oauth-protected-resource',
          destination: '/oauth/protected-resource',
        },
        { source: '/.well-known/api-catalog', destination: '/oauth/api-catalog' },
        { source: '/index.md', destination: '/markdown' },
        { source: '/blogs/:slug.md', destination: '/markdown/blogs/:slug' },
        { source: '/features.md', destination: '/markdown/features' },
        { source: '/features/:slug.md', destination: '/markdown/features/:slug' },
        { source: '/pricing.md', destination: '/markdown/pricing' },
        { source: '/about-us.md', destination: '/markdown/about-us' },
        { source: '/about.md', destination: '/markdown/about-us' },
        { source: '/contact.md', destination: '/markdown/contact' },
        { source: '/privacy.md', destination: '/markdown/privacy' },
        { source: '/sandbox.md', destination: '/markdown/sandbox' },
        { source: '/compare.md', destination: '/markdown/compare' },
        { source: '/compare/:slug.md', destination: '/markdown/compare/:slug' },
        { source: '/guides.md', destination: '/markdown/guides' },
        { source: '/guides/:slug.md', destination: '/markdown/guides/:slug' },
        { source: '/videos.md', destination: '/markdown/videos' },
        { source: '/shorts.md', destination: '/markdown/shorts' },
        { source: '/sitemap-videos.xml', destination: '/sitemap-videos' },
      ]
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
        // Hashed chunks under /_next/static: Next.js sets immutable caching itself.
        {
          // Long-lived cache for public static assets (images, fonts, favicons)
          source: '/static/(.*)',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
          ],
        },
      ]
    },
    webpack: (config, options) => {
      // Disabling source maps in development breaks HMR and causes
      // "Cannot read properties of undefined (reading 'call')" chunk errors.
      if (!options.dev) {
        config.devtool = false
        if (config.cache) {
          config.cache = Object.freeze({
            type: 'memory',
          })
          config.cache.maxMemoryGenerations = 0
        }
      }
      return config
    },
  })
}
