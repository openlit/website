/**
 * The words of /guides and /guides/<slug> around the guide data
 * (data/best-guides.ts). Chinese: data/guides.zh.ts.
 */
export const GUIDES = {
  meta: {
    title: 'LLM & Agent Observability Buyer’s Guides (2026)',
    description:
      'Buyer’s guides to the best LLM and AI agent observability platforms in 2026, compared on cost tracking, evals, self-hosting, license and price.',
    keywords: [
      'best LLM observability tools',
      'agent observability platforms',
      'LLM observability comparison',
      'self-hosted LLM observability',
    ],
  },
  crumbs: { home: 'Home', guides: 'Guides' },
  header: { eyebrow: 'Resources', title: 'Guides', slugEyebrow: 'Guides' },
  index: {
    h1: "LLM and agent observability buyer's guides",
    sub: 'Side-by-side roundups of LLM observability and AI agent observability platforms, compared on license, self-hosting, cost tracking and evals.',
    pixel: 'Buyer guides',
    allGuides: 'All guides',
    tools: (n: number) => `${n} tools compared`,
    updated: 'Updated',
    categories: {
      label: 'Filter by type',
      all: 'All guides',
      buyer: 'Buyer’s guides',
      howto: 'How-to guides',
    },
    search: {
      label: 'Search the guides',
      placeholder: 'Search guides',
      empty: 'No guides match that. Try fewer or other words.',
      clear: 'Clear the search',
    },
    howTo: 'How-to guides',
    /** Blog posts (English only), each a link and an optional note after it. */
    howToLinks: [
      {
        href: '/blogs/monitor-claude-code-usage-and-cost',
        text: 'How to monitor Claude Code usage and cost',
        note: ' (Codex, Cursor, and OpenCode too)',
      },
      {
        href: '/blogs/monitor-ollama-with-opentelemetry',
        text: 'How to monitor Ollama',
        note: ' (tokens, latency, and GPU metrics)',
      },
      {
        href: '/blogs/openlit-openwebui',
        text: 'Open WebUI monitoring: token usage, cost, and telemetry',
        note: '',
      },
      {
        href: '/blogs/protect-prompt-injection',
        text: 'Protect LLM apps from prompt injection',
        note: '',
      },
    ],
  },
  guide: {
    back: 'Back to the guides',
    eyebrow: "Buyer's guide",
    updated: 'Last updated',
    by: 'By the OpenLIT team',
    shortAnswer: 'Short answer',
    glance: 'The list at a glance',
    table: 'Comparison table',
    cols: { tool: 'Tool', license: 'License', selfHost: 'Self-host', pricing: 'Pricing model' },
    bestFor: 'Best for:',
    strengths: 'Strengths',
    limitations: 'Limitations',
    license: 'License:',
    selfHost: 'Self-host:',
    website: 'Website',
    vs: (name: string) => `OpenLIT vs ${name}`,
    howToChoose: 'How to choose',
    need: 'If you need',
    pick: 'Pick',
    criteria: 'Evaluation criteria',
    methodology: (date: string) =>
      `Methodology: we compared public documentation, licenses, and repositories for each tool as of ${date}. OpenLIT is our product. Pricing changes often, so we do not list prices; check each vendor's site. Spot an error? Email contact@openlit.io.`,
    faq: 'FAQ',
    related: 'Related guides',
    allComparisons: 'All comparisons',
  },
}
