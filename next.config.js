const { withContentlayer } = require('next-contentlayer2')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
const DuplicatePackageCheckerPlugin = require('duplicate-package-checker-webpack-plugin')

/**
 * Reprints edge server JS as ASCII-only after minification.
 *
 * The minifier turns quoted keys such as "\u{1D51A}" (from html-entities, used by
 * the blog renderer) into bare non-ASCII identifiers. On Cloudflare Pages,
 * next-on-pages then failed to parse the blog bundle with
 * "Unexpected character '\uFFFD'" at one of those characters, depending on
 * where it landed in the file. ASCII-only output has no multi-byte characters
 * left to break. Terser only parses and reprints here: no compress, no mangle.
 */
class AsciiOnlyEdgeOutputPlugin {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack
    compiler.hooks.compilation.tap('AsciiOnlyEdgeOutputPlugin', (compilation) => {
      compilation.hooks.processAssets.tapPromise(
        {
          name: 'AsciiOnlyEdgeOutputPlugin',
          stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1,
        },
        async (assets) => {
          const { minify } = require('next/dist/compiled/terser')
          for (const name of Object.keys(assets)) {
            if (!/\.(js|mjs)$/.test(name)) continue
            const code = assets[name].source().toString()
            // eslint-disable-next-line no-control-regex -- checking for ASCII-only output
            if (/^[\x00-\x7f]*$/.test(code)) continue
            let output
            for (const asModule of [false, true]) {
              try {
                const result = await minify(code, {
                  compress: false,
                  mangle: false,
                  module: asModule,
                  ecma: 2020,
                  format: { ascii_only: true, comments: 'some' },
                })
                output = result.code
                break
              } catch {
                // Not a script; try again as an ES module.
              }
            }
            if (output === undefined) {
              compilation.warnings.push(
                new compiler.webpack.WebpackError(
                  `AsciiOnlyEdgeOutputPlugin: could not reprint ${name}; left unchanged`
                )
              )
              continue
            }
            compilation.updateAsset(name, new sources.RawSource(output))
          }
        }
      )
    })
  }
}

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
      '<https://openlit.io/llms.txt>; rel="llms-txt", <https://openlit.io/llms-full.txt>; rel="llms-full-txt"',
  },
]

/**
 * @type {import('next/dist/next-server/server/config').NextConfig}
 **/
module.exports = () => {
  const plugins = [withContentlayer, withBundleAnalyzer]
  return plugins.reduce((acc, next) => next(acc), {
    reactStrictMode: true,
    pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
    eslint: {
      dirs: ['app', 'components', 'layouts', 'scripts'],
    },
    experimental: {
      optimizePackageImports: ['lucide-react'],
    },
    images: {
      formats: ['image/avif', 'image/webp'],
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
        },
        {
          protocol: 'https',
          hostname: 'avatars.githubusercontent.com',
        },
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
        { source: '/index.md', destination: '/markdown' },
        { source: '/pricing.md', destination: '/markdown/pricing' },
        { source: '/enterprise.md', destination: '/markdown/enterprise' },
        { source: '/about-us.md', destination: '/markdown/about-us' },
        { source: '/about.md', destination: '/markdown/about-us' },
        { source: '/contact.md', destination: '/markdown/contact' },
        { source: '/privacy.md', destination: '/markdown/privacy' },
        { source: '/sandbox.md', destination: '/markdown/sandbox' },
        { source: '/compare.md', destination: '/markdown/compare' },
        { source: '/compare/:slug.md', destination: '/markdown/compare/:slug' },
        {
          source: '/agent-harness-engineering.md',
          destination: '/markdown/agent-harness-engineering',
        },
        { source: '/glossary.md', destination: '/markdown/glossary' },
        { source: '/glossary/:slug.md', destination: '/markdown/glossary/:slug' },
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
        // Immutable cache for hashed Next.js static chunks. Production only: dev
        // chunk names carry no hash (e.g. app/(wrapped)/page.js), so caching them
        // for a year makes the browser run stale code after any edit.
        ...(process.env.NODE_ENV === 'production'
          ? [
              {
                source: '/_next/static/(.*)',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
              },
            ]
          : []),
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
      config.plugins.push(new DuplicatePackageCheckerPlugin())
      if (!options.dev && options.nextRuntime === 'edge') {
        config.plugins.push(new AsciiOnlyEdgeOutputPlugin())
      }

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
