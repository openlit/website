# components/ui: the site's UI library

Every page is built from these components, as the product's screens are built
from `@openlit/ui` in openlit-platform. Interactive parts sit on Vercel's
UI SDK (`@ui-sdk/react`), so the agent bridge can read and use them.

| Component | File | Use it for |
| --- | --- | --- |
| `Frame`, `Block` | `section.tsx` | The framed column and its blocks. Corner brackets mark where a block's rule meets the rails. A block isn't laid out or painted until it's near the screen, so keep anything other blocks need (SVG `<defs>`, like `DitherDefs`) outside it. |
| `SectionHead`, `Eyebrow` | `section.tsx` | Every section's heading: eyebrow, title (h2, or the page's h1), one line under it. |
| `Button`, `ButtonBase` | `button.tsx` | Every button and call-to-action link (`href`, `external`). UI SDK's Button; render something else with `render` (not `asChild`). Variants: `default` (the CTA), `outline`, `ghost`, `link`, `surface` (a raised box on the dark pages), `brand`/`brandOutline` (the light pages), `shell` (the shell's icon buttons). `ButtonBase` is the same button with no look, for controls that bring theirs (sidebar rows, scene controls). |
| `SceneHero` | `hero.tsx` | The night-sky hero of pricing, about and each feature: h1 line, pixel word, one line, actions, scene. |
| `TileGrid`, `Tile`, `TileTitle`, `TileBody`, `stepNumber` | `tiles.tsx` | Cards divided by hairlines (steps, values, plans, capabilities). `TileTitle mark` adds the pixel number. |
| `CardLink` | `card-link.tsx` | A whole card that goes somewhere (features, comparisons, guides, 404). UI SDK's Button rendered as a link. |
| `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`, `TabsIndicator` | `tabs.tsx` | Segmented toggles (the pricing switch). UI SDK's Tabs; `keepMounted` keeps every panel in the server HTML. |
| `Table`, `TableHeadRow`, `TableBody`, `cell` | `table.tsx` | Data tables: a named, keyboard-scrollable region with a caption; `boxed` for the light pages. |
| `CodeBlock` | `code-block.tsx` | A terminal-style block with a file name. |
| `Badge` | `badge.tsx` | Mono chips (`chip`) and counts (`count`). |
| `StatBand` | `stat.tsx` | Big numbers in a row (a `<dl>`). |
| `FaqGrid` | `faq.tsx` | Questions as cards (UI SDK's Collapsible). Pair it with FAQPage JSON-LD from the same data. |
| `FlowOverlay` | `flow-overlay.tsx` | The site's one pop-up (site search, the waitlist), as openlit-platform's: a see-through page, the logo bar, a box between dashed guides. Use it for every new pop-up, and keep its description to one line, on a phone too. |
| `Dialog` and parts | `dialog.tsx` | What `FlowOverlay` is built on. UI SDK's Dialog, in the top layer; name it with `DialogTitle`. |
| `AgentBridge` | `agent-bridge.tsx` | Mounted once in `app/layout.tsx`. Don't mount it again. |
| `GithubIcon` | `brand-icons.tsx` | Brand marks; lucide-react no longer ships them. |

Shell menus (`components/shell/menu.tsx`: `Menu`, `MenuTrigger`, `MenuLink`, `MenuAction`, `MenuSection`) sit on UI SDK's Menu. Every dropdown row (menus, selects, the site search) wears `menu-row` (tailwind.css): grey corners when highlighted, hatched with orange corners when it's the current choice.

## Rules

- **Words live in data, not in components.** A page's copy goes in `data/<page>.ts`. The page, its metadata, its JSON-LD and its markdown copy (`/<page>.md`) all read from that file. See `data/home.ts`.
- **One heading pattern.** Every section uses `SectionHead`: a short title (a few words), no eyebrow, and no keyword-stuffed line under it. Pass the same id to `Block`'s `labelledBy`, so each section is a named region. A section with no visible heading gets `Block`'s `label`.
- **Links an agent should follow are Buttons.** A plain `<a>` isn't a UI SDK component, so the agent bridge can't see or press it. Use `<Button href>` for calls to action. Ordinary links in running text stay `<a>` or `Link`.
- **Mark actions that need the visitor.** Use `data-agent-confirm="<what it does>"` on anything that sends something on the visitor's behalf (an email, a form). An agent then has to ask the visitor first. Use `data-agent-hidden` on regions agents must not read.
- **Content stays in the server HTML.** Crawlers and answer engines often don't run JavaScript. Collapsed content uses `hiddenUntilFound`, so it stays in the page.
- **Every word in the page's language.** Visible text, `aria-label`, `title`, `alt`, `placeholder`, `label`/`name` props, status and confirm messages all come from `data/<page>.ts` + `.zh.ts`, `messages({ en, zh })`, or `lib/i18n/shell.ts` / `ui.ts`. `node scripts/check-i18n.mjs` fails on anything else; mark a brand, a command or a code sample with `// i18n-ignore`.
- **Feel.** Buttons press with `active:scale-[0.97]` on `--ease-out`; focus shows a `focus-visible` ring; touch targets reach 44px (`hit` widens small ones on touch screens); transitions name their properties (never `all`); hover styles only apply on hover devices (Tailwind's `hover:`); motion stops under `prefers-reduced-motion`.
- **No text only for agents.** Make the page agent-ready with markup, not with visible copy: headings and named sections, labels, JSON-LD, the markdown copies, and the bridge.

## Agents

In development, `window.agent` is the bridge. Try it from the console:

```js
agent.snapshot()
await agent.act({ steps: [{ ref: 'Answer: How do you measure AI ROI?', action: 'toggle' }] })
```

In browsers that support WebMCP, browser agents get the same `snapshot`, `query` and `act` tools. The UI SDK docs ship in `node_modules/@ui-sdk/react/docs` (start at `agents.md`).
