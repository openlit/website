<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Building pages on this site

- Build every page from the UI library in `components/ui` (rules: `components/ui/README.md`). It sits on Vercel's UI SDK (`@ui-sdk/react`), as openlit-platform's `@openlit/ui` does, so the agent bridge (`components/ui/agent-bridge.tsx`) can read and use each page.
- A page's words live in `data/<page>.ts`. The page, its metadata, JSON-LD and markdown copy all read from there (see `data/home.ts`).
- Builds use webpack (`next build --webpack`), because Contentlayer hooks into webpack. The site deploys to Cloudflare as a Worker through OpenNext (`yarn deploy`).

## Code rules

- **One UI library.** Pages and sections use `components/ui` (Frame, Block, SectionHead, Button, Tiles, Table, FaqGrid, Tabs, Dialog). Every control an agent should be able to press is a `Button` or `ButtonBase`, never a bare `<button>` (a click-away backdrop is the only exception). Need something new? Add it to `components/ui` and its README, then use it.
- **Words in data.** English lives in `data/<page>.ts` (pages) and `locales/en/ui/` (components); components hold no sentences.
- **Change English, change every language.** The site is in eight languages. Any text you add, edit or remove in English must be changed in all seven others (`locales/zh`, `vi`, `ko`, `ja`, `es`, `ar`, `ur`) in the same piece of work, then recorded with `yarn i18n:synced --all`. `yarn check:i18n` fails, and so does the commit, while any language is behind. How: `locales/README.md`.
- **Theme tokens, not hex.** Colours come from the CSS variables in `css/tailwind.css` (`fp-*` page, `--px-*` accents, `--lm-*` monitor, `--rv-*` scene, `--tb-*` logo board). Light mode is white with black text, dark mode is near-black (openlit-platform's neutrals); every colour must read in both. A new hex value needs a light and a dark value.
- **Server first.** Add `'use client'` only to the smallest part that needs the browser. Load dialogs and anything heavy only when it's opened (as site search and the waitlist do).
- **Images.** Raster images go through Next's optimiser (`next/image`, `getImageProps`, or `BlogImage` in posts), with a width and height. Plain `<img>` is for SVG logos and avatars only.
- **Motion.** `transform` and `opacity` only, named transitions (never `all`), off under `prefers-reduced-motion`, paused off screen, hover only on hover devices.
- **Copy rules.** Never write OpenTelemetry, OTel or "open source" in copy. Compare features, value and cost; never call a tool "more mature", "better" or "better at scale" (`lib/compare-wording.test.ts`). Positioning: `.agents/product-marketing.md`.

## Agent-ready

Every page must stay usable by agents. Keep these working and tested (`lib/agent/*.test.ts`):

- A Markdown copy of each page (`/<page>.md`, or `Accept: text/markdown`), listed in `lib/llms/pages.ts`, and `/llms.txt`, `/llms-full.txt`.
- `/openapi.json`, `/.well-known/api-catalog` (RFC 9727), the OAuth metadata under `/.well-known/`, and JSON errors with a hint.
- The agent bridge reads UI SDK components, so interactive parts stay UI SDK; mark actions that send something with `data-agent-confirm`.
- JSON-LD from the same data as the page; content in the server HTML (collapsed parts use `hiddenUntilFound`).

## Speed budget

Measured on a production build (`yarn analyze` for the bundle report):

- Home page JavaScript at load: about 280 KB gzipped, of which Next and React are about 240 KB. A change that adds more than 10 KB to the first load needs a reason in the PR.
- No layout shift on load (CLS 0). Fonts are self-hosted and preloaded.
- No new third-party script; analytics stays `lazyOnload`.

## Skills: which to use when

Skills live in `.claude/skills` (Emil Kowalski's skills from aiforui.dev, `claude-seo`, and `marketingskills`; licences beside them). Use them as follows:

| When you are… | Use |
| --- | --- |
| Building or changing UI, a component's feel | `emil-design-eng`, `pick-ui-library` |
| Adding or changing motion | `animate`, then `review-animations`; `choreograph` for groups; `interrupt-ui` |
| Auditing a page's design | `emil-design-eng` and `break-ui` (long and missing data), `fix-layout-shift`, `mobile-native`, `animation-performance` |
| Too much motion / slow feel | `remove-animations`, `improve-animations` |
| Writing or editing page copy | `copywriting`, then `copy-editing`; read `.agents/product-marketing.md` first |
| Writing a blog post or guide | `content-strategy` (topic), `seo-content-brief`, `seo-content` (check the draft), `ai-seo` / `seo-geo` (citations in AI answers) |
| Comparison or alternative pages | `competitors`, `seo-competitor-pages` |
| Structured data | `seo-schema` / `schema` |
| A site-wide SEO or agent audit | `seo-audit`, `seo-technical`, `seo-agentic`, `seo-sitemap`, `seo-hreflang` (for the seven translated languages), `seo-images` |
| Conversion on a page | `cro`, `signup` (the waitlist), `pricing` |
| Launch or marketing plans | `launch`, `marketing-ideas`, `product-marketing` (keeps the positioning file current) |

Skills that call paid APIs or outside accounts (`seo-dataforseo`, `seo-google`, `seo-bing`, `seo-posthog`, `seo-image-gen`) need the owner's go-ahead first.

## Before you commit

The pre-commit hook runs lint-staged, `check:i18n`, `test` and `typecheck` (a few seconds). Before you push or open a PR, also:

1. `yarn verify`: lint, types, translations, tests and the production build. The build must finish with 0 warnings.
2. UI changes: review the diff with `emil-design-eng` (and `review-animations` for motion), and look at the changed pages in light and dark, at 375px and 1440px.
3. Copy changes: translate them into every language (`locales/README.md`). Run `copy-editing` on the new text and check it against the copy rules above.
4. New or changed blog posts, guides or comparisons: run `seo-content`, and check the page's Markdown copy and JSON-LD.
5. Agent-facing changes (routes, `proxy.ts`, `lib/agent`, `lib/llms`): add or update a test in `lib/agent/agent-readiness.test.ts`.
