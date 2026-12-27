# Languages

The site is in English, Chinese (`zh`), Vietnamese (`vi`), Korean (`ko`), Japanese (`ja`), Spanish (`es`), Arabic (`ar`) and Urdu (`ur`). Blog posts, videos and shorts are English only.

## The rule

**English changed? Change every language in the same piece of work.** English is the source: `data/<page>.ts` for pages, `locales/en/ui/<name>.ts` for components. When you add, edit or remove a text there:

1. Make the same change in `locales/<code>/` for **all seven** languages: the same file name under `pages/` or `ui/`, the same keys.
2. Run `yarn check:i18n`. It lists every text that is missing, left in English, or `[stale]` (its English changed since it was translated).
3. When each one is translated, record it: `yarn i18n:synced --all` (or name the languages you did). This writes `locales/<code>/synced.json`. Never run it to silence the check: it says "I have translated these".
4. If you changed a hero line, a feature's name or summary, or the pricing or about hero, redraw the share cards: `node scripts/og-images.mjs`.

The pre-commit hook runs the check, so a commit with a language left behind fails.

## Where words live

| Path                             | What                                                                         |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `data/<page>.ts`                 | A page's words in English, with its facts (prices, links, slugs)             |
| `locales/en/ui/<name>.ts`        | A component's words in English                                               |
| `locales/<code>/pages/<page>.ts` | A page's words in a language: same exports, typed from the English           |
| `locales/<code>/ui/<name>.ts`    | A component's words in a language: `const words: typeof en`                  |
| `locales/<code>/client.ts`       | What the browser downloads. Only words client components need                |
| `locales/<code>/index.ts`        | Everything, for the server                                                   |
| `locales/<code>/synced.json`     | The English this language was translated from. Written by `yarn i18n:synced` |

In a component: `const COPY = words('name', en)`, then `COPY[locale]`. For a page: `pageWords(locale, 'about', { ABOUT }).ABOUT`. A reader downloads only their own language, so never import `locales/<code>` (other than `en`) or `locales/register` from a client component.

## How to translate

- Write for a reader of that language; don't go word for word. Same facts, same numbers, same order, same tone: short, plain, direct.
- Keep product, company, model and tool names as they are (OpenLIT, Langfuse, gpt-4o, ClickHouse), and code, commands, URLs and link targets.
- Follow the copy rules in `.agents/product-marketing.md`: never write OpenTelemetry, OTel or "open source" (or their translation) where English doesn't, and never call a tool more mature or better.
- Lengths matter. Hero lines, buttons, labels and scene plates sit in fixed spaces: keep them about as long as the English. The waitlist's description stays on one line on a phone.
- Format numbers, prices and units with `numbers('<code>')` from `lib/i18n/numbers.ts`, as the English file does.
- Search `keywords` are what people in that language type, not a translation of the list.
- Arabic and Urdu read right to left: the page mirrors by itself (`dir` on `<html>`). Use logical classes (`ms-`, `pe-`, `text-start`, `start-`), never `ml-`, `pr-`, `text-left`. Drawings, screens and code stay left to right.

## Adding a language

Add its code to `lib/i18n/config.ts` and `lib/i18n/numbers.ts` (the types list every place), copy the `zh` folder's file list, add it to `locales/register.ts`, `components/i18n/words.tsx` and the redirect in `next.config.js`, then translate until `node scripts/check-i18n.mjs <code>` passes.
