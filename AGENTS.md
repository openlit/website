<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Rules

1. **One UI library.** Every part of every page is a reusable component from `components/ui`. If it doesn't exist, add it there and to `components/ui/README.md`, then use it.
2. **Vercel's UI SDK everywhere.** Anything a person can press, open, type in or pick sits on `@ui-sdk/react`, through `components/ui`. No bare `<button>`, `<input>`, `<select>` or `<dialog>`, and no hand-made tabs or menus.
3. **Latest versions.** Aim for the newest release of every dependency. When one can't move, say which and why.
4. **Nothing dead.** No unused or legacy code, assets, files, folders, styles, words or packages anywhere in the repo. A change deletes what it replaces. `yarn test` fails on a file, image or package nothing uses.
5. **Ultra fast.** `yarn build && yarn lighthouse` scores at least 95 in every category on every page it checks. Pass the pages you changed too (`yarn lighthouse /pricing /zh`).
6. **It looks like the product.** Same colours, type, corners, buttons, selected states and pop-ups as `openlit-platform` (`packages/ui`, its `docs/RULES.md` rule 1). When the two differ, the product wins.
7. **Simple first, then findable.** Design and simplicity are never traded for SEO, AEO or word count. Developers skip pages that read like SEO:
   - Never add visible text, headings, questions or links just for search engines or AI. Put facts for machines in metadata, JSON-LD, the Markdown copies and `llms.txt`, and only facts the page also supports.
   - A section is a short title and at most two short sentences, then show it. If a sentence can go, it goes.
   - Run `humanizer` on new or changed English, `seo-page` and `aeo` on the page, then score it with the table in `.claude/skills/aeo/SKILL.md`. **It ships at 90 or more out of 100, and only if the design gate passes.** A lower score is never fixed by adding text.
8. **Ready for agents.** AI crawlers may read, cite and train on every public page (`app/robots.txt`). Every English page and blog post has a Markdown copy (`<page>.md`, or `Accept: text/markdown`) and is reachable from `llms.txt`, except the blog list, the legal pages and single videos; content is in the server's HTML; missing pages are real 404s; controls work through the agent bridge. A new page or route gets a test in `lib/agent/agent-readiness.test.ts`.
9. **Light on the Worker.** Cloudflare's free plan stops a request at 10 ms of CPU, and starting Next takes far more. Everything a visitor, crawler or bot can ask for is built ahead (`force-static`, no `revalidate`, no `cookies()` or `headers()` in a page) and sent by `worker.ts` without Next. Keep what `worker.ts` imports small: a Worker reads its whole main file when it starts.

## Adding a page

One entry in `data/` makes the page, and with it the metadata, JSON-LD, sitemap, `llms.txt`, Markdown copy, menus and search. Don't write any of those by hand. What's left to do is below.

**A feature** (`/features/<slug>`)

1. **Words:** add it to `FEATURES` in `data/features.ts`, within the lengths its types give. Update the number of tools in `FEATURES_INDEX.sub` and bump `FEATURES_UPDATED`.
2. **Scene:** `components/features/scenes/<slug>.tsx`, listed in `scenes/index.tsx`. It shows the feature itself at work. A game is a bonus: only if it's fun, is about the feature, has a score, and the player starts it. Name it in `GAME_PAGES` (`lib/score.ts`) and give it a name and a `brag` in `locales/en/ui/game.ts`, then `node --experimental-strip-types scripts/score-cards.mjs` draws the card its shared scores show.
3. **Screenshots:** the one panel of the product that shows its value, light and dark, as `public/static/images/features/screens/<slug>-<theme>-<960|1600>.webp`, with its size in `SHOT_SIZE`.
4. **Links:** name it in the `related` of two or three features. If a plan limits it, add it to `data/pricing.ts`.
5. **Languages:** all seven (`locales/README.md`), then `node scripts/og-images.mjs` for the share images.

**A guide** (`/guides/<slug>`)

1. **Words:** add it to `BEST_GUIDES` in `data/best-guides.ts`. Reuse the tools already there; check every fact about another tool on its own site, and leave out its prices.
2. **Short answer first:** `shortAnswer` answers the title in two or three sentences. Set `published` and `updated`.
3. **Links:** `relatedSlugs` here, and this guide in theirs.
4. **Languages:** all seven.

**A blog post** (`/blogs/<slug>`, English only)

1. **File:** `data/blogs/<slug>.mdx` with `title`, `seoTitle` (50 characters or fewer), `summary` (120 to 160), `date`, `lastmod`, `tags`, `authors` and `images`. Use tags we already have. Set `canonicalUrl` only for a post first published elsewhere.
2. **Text:** the answer comes first, then the proof. Real code that runs, real numbers with their source, real screenshots with alt text.
3. **Images:** webp in `public/static/images/blogs/<slug>/`. `node scripts/blog-header.mjs` draws the header, which is also the share image; `node scripts/blog-screenshots.mjs` takes the product screenshots.
4. **Links:** to the feature it's about, and from an older post on the same subject. A how-to also goes in `howToLinks` in `data/guides.ts`.

**A comparison** (`/compare/<slug>`)

1. **Words:** add it to `data/comparisons.ts`, slug `openlit-vs-<name>`. Check every row on the other tool's own site or docs, say plainly when to choose it, and leave out its prices.
2. **Search:** name it in `COMPARE.meta` in `data/compare.ts`.
3. **Languages:** all seven.

**A picture or other file**

1. **Where:** `public/static/images/`, a post's in `blogs/<slug>/`. Webp, or SVG for logos and icons. No wider than 2400 pixels. Delete the ones it replaces.
2. **Show it** with `next/image`: a width and height (or `fill` in a sized box), `sizes` and alt text. Only the page's first big picture gets `preload`. In a post, a Markdown image with alt text is enough; `scripts/blog-image-sizes.mjs` finds its size.
3. **Don't make smaller copies.** The build does (`scripts/resize-images.mjs`), as webp in `public/static/resized/`, which isn't committed. It reads the built HTML, so a picture that only appears after a click must be in the server's HTML too. `next dev` shows the originals. Feature screenshots are the exception: they come in two sizes, made by hand.
4. **Changed a picture? Give it a new name.** Browsers keep the old one for days.
5. **From another site?** Copy it here. Only YouTube thumbnails are fetched, by the build.

**Another page or a route**

1. **A page** has its words in `data/<page>.ts`, and two routes: `app/(en)/(wrapped)/` and `app/(intl)/[locale]/`. Copy the closest page there is, such as `about-us`.
2. **A route** (`route.ts`) is `force-static`. One that must run on each request starts Next: answer it in `worker.ts` instead, as the waitlist is.

**An address that changes or goes away**

Add the old one to `data/redirects.js`, pointing at the page on the same subject, never the home page. Keep it for good.

**Before any of them ships**

1. `humanizer` on the words, then the page score: 90 or more, design gate passed (rule 7).
2. Look at it on a phone and a desktop, in light and dark. Look at one right-to-left language if it's translated.
3. `yarn verify`, then `yarn lighthouse /<page>`.
4. Open `/<page>.md` and find the page in `/llms.txt` and `/sitemap.xml`.

A new kind of page needs those four outputs wired up once (`lib/llms/pages.ts`, `app/sitemap.ts`, `lib/search-index.ts`, `next.config.js` for `.md`), with a test, and its own list here. Shared game scores (`/play/<game>/<score>`, `lib/score-page.ts`) are the exception: there's no end of them, so they're `noindex` and in none of the four.

## Changing the Worker

For `worker.ts`, `lib/prebuilt.ts`, `lib/image-loader.ts`, `next.config.js`, `proxy.ts`, `wrangler.jsonc` or the scripts that build them. `yarn dev` and `yarn lighthouse` don't run any of the Worker, so also:

1. `yarn preview`, and ask for what you changed **first, on a Worker that has just started**. Once any request has started Next, code that quietly needs it works, and the bug only shows on the live site.
2. Compare with the live site: status and headers for a browser, `Accept: text/markdown`, `HEAD`, `POST`, a missing page and a redirect.
3. Keep the upload small. `npx wrangler deploy --dry-run` shows its size: about 2.5 MB gzipped in December 2026. If it grows, find out why before you ship.

## Shipping

Pushing to `main` deploys to openlit.io in about three minutes. Then open the pages you changed, their pictures and their `.md` on the live site, and look for errors in the Worker's **Observability** tab. For the first half minute the old version still answers some requests.

## Working here

- `yarn verify` runs lint, types, translations, tests and the build.
- The site is in eight languages, and the commit check fails when one falls behind the English: `locales/README.md`.
- `.agents/product-marketing.md` holds the positioning and the words we don't use.
