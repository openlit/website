/*
 * Addresses that moved, and the page that now answers them (next.config.js
 * `redirects()`, permanent). Each points at the page on the same subject, never at
 * the home page: search engines read that as a missing page.
 * Keep them for good: old links and search results never stop pointing here.
 */

/** Pages with a Markdown copy at both ends: `<old>.md` moves too. */
const PAGES = {
  '/enterprise': '/pricing',
  '/agent-harness-engineering': '/blogs/harness-engineering-loop-openlit',
  '/guides/best-open-source-llm-observability-tools':
    '/guides/best-self-hosted-llm-observability-tools',
  '/glossary': '/guides',
  '/glossary/agent-evals': '/features/evaluations',
  '/glossary/agent-harness': '/blogs/harness-engineering-loop-openlit',
  '/glossary/agent-observability': '/guides/best-ai-agent-observability-platforms',
  '/glossary/guardrails': '/blogs/protect-prompt-injection',
  '/glossary/harness-engineering': '/blogs/harness-engineering-loop-openlit',
  '/glossary/llm-as-a-judge': '/features/evaluations',
  '/glossary/llm-evaluation': '/features/evaluations',
  '/glossary/llm-observability': '/guides/best-llm-observability-tools',
  '/glossary/opentelemetry-genai-semantic-conventions':
    '/blogs/how-to-add-observability-to-your-llm-app-in-2-minutes-with-opentelemetry',
  '/glossary/prompt-management': '/blogs/prompt-versioning-with-prompt-hub',
  '/glossary/trajectory-evaluation': '/features/evaluations',
}

const REDIRECTS = {
  // What people type: one address per page.
  '/blog': '/blogs',
  '/blog/:slug*': '/blogs/:slug*',
  '/about': '/about-us',
  '/privacy': '/privacy-policy',
  // The old share image, still named by posts shared before December 2026.
  '/static/images/og-image.png': '/static/images/og/home.png',
  ...PAGES,
  ...Object.fromEntries(Object.entries(PAGES).map(([from, to]) => [`${from}.md`, `${to}.md`])),
}

module.exports = REDIRECTS
