---
name: aeo
description: Check and score a page of this site for answer engines (ChatGPT, Claude, Perplexity, Google's AI answers) and search without making it longer or uglier. Use for AEO, GEO, AI visibility, "will AI cite this page", or the page score in AGENTS.md rule 7.
---

# AEO for this site

Help AI tools read, trust and quote a page while a developer still sees a short, good-looking one. Design and simplicity win every conflict.

## 1. The design gate

Any "no" fails the page, whatever its score:

- Does it still look and feel like `openlit-platform`, in light and dark, on a phone and a desktop?
- Is it as short as it was, or shorter? New text needs a reader who asked for it.
- Would a developer read it to the end without feeling sold to or optimised at?

## 2. The score

Score the built page, not the plan. Give each line full, half or no points, with the evidence.

| Part | Points | Full points when |
| --- | --- | --- |
| **Simple** (40) | 15 | Someone new can say what the page offers after five seconds |
| | 15 | Every section is a short title and at most two short sentences, and nothing repeats |
| | 10 | It shows the thing (a scene, a table, code, a number) instead of describing it |
| **Human** (20) | 10 | `humanizer` finds nothing worth changing |
| | 10 | Every claim is specific, and is in `data/` or has a source |
| **Found** (20) | 10 | One clear title, description, h1 and canonical, all true to the page; Lighthouse SEO is 100 |
| | 10 | JSON-LD says only what the page shows, from the same data |
| **Quoted** (20) | 10 | The page's main question is answered in its first two sentences, in words that stand alone when quoted |
| | 10 | Its Markdown copy opens, is dated, holds the same facts, and is linked from `llms.txt` |

**90 or more ships.** For a lower score, cut, clarify or move facts into metadata. Never add paragraphs, keywords or extra FAQs to raise it. Drop a line that can't apply (a translated page has no Markdown copy) and scale the rest to 100.

Report the score, the lines that lost points and the smallest fix for each.

## 3. What is worth doing

- **Access comes first.** A blocked crawler, text that needs JavaScript or a missing page that answers 200 undoes everything else. Check with `curl`, and check Cloudflare's bot settings, which can block what `robots.txt` allows.
- **Be the source.** Exact prices, limits, commands and measured results get quoted. General advice doesn't.
- **Keep facts the same everywhere:** the page, its Markdown copy, `llms.txt`, the docs and GitHub.
- **Be honest about the extras.** Google says its AI answers need no `llms.txt`, special schema or text cut into chunks. We keep `llms.txt` and the Markdown copies because coding agents read them, not as a ranking trick.

For more depth, use `ai-seo` (engines, crawlers, measuring), `seo-geo` (citations), `seo-agentic` (agents using the site), `seo-page` and `seo-schema`. Where their advice asks for more text, this file wins.
