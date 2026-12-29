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

**Before any of them ships**

1. `humanizer` on the words, then the page score: 90 or more, design gate passed (rule 7).
2. Look at it on a phone and a desktop, in light and dark. Look at one right-to-left language if it's translated.
3. `yarn verify`, then `yarn lighthouse /<page>`.
4. Open `/<page>.md` and find the page in `/llms.txt` and `/sitemap.xml`.

A new kind of page needs those four outputs wired up once (`lib/llms/pages.ts`, `app/sitemap.ts`, `lib/search-index.ts`, `next.config.js` for `.md`), with a test, and its own list here. Shared game scores (`/play/<game>/<score>`, `lib/score-page.ts`) are the exception: there's no end of them, so they're `noindex` and in none of the four.

## Working here

- `yarn verify` runs lint, types, translations, tests and the build.
- The site is in eight languages, and the commit check fails when one falls behind the English: `locales/README.md`.
- `.agents/product-marketing.md` holds the positioning and the words we don't use.
