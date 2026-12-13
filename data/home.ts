/*
 * The home page's words, in one place: the page, its metadata, its JSON-LD
 * and its markdown copy (/index.md) all read from here, so they never drift.
 *
 * Positioning: OpenLIT measures AI cost and AI ROI. Teams already know what
 * they spend on AI; OpenLIT shows what each agent run costs, what it brought
 * back, and where to cut. Primary keyword: "AI cost and ROI"; with it,
 * "AI ROI", "measure AI ROI", "cost per agent run", "ROI per agent",
 * "AI spend", "AI cost management", "AI cost optimization".
 *
 * Bump HOME_UPDATED (constants/site-dates.ts) when this copy changes.
 */

import type { FaqItem } from '@/components/ui/faq'
import type { StatItem } from '@/components/ui/stat'

/** The page title (the site name is appended): primary keyword first. */
export const HOME_TITLE = 'AI Cost and ROI for Every AI Agent'

/** Meta description, 155 characters at most. */
export const HOME_DESCRIPTION =
  'OpenLIT measures AI cost and ROI: cost per agent run, value per outcome and ROI per agent, so you can cut wasted AI spend and show finance the value.'

/** The quotable one-paragraph answer to "what is OpenLIT?". */
export const HOME_DEFINITION =
  'OpenLIT is an AI cost and ROI platform. It prices every AI agent run, ties it to the outcome it produced, and shows ROI per agent, so teams can cut wasted AI spend and prove the value of the AI they keep.'

export const HOME_KEYWORDS = [
  'AI cost and ROI',
  'AI ROI',
  'measure AI ROI',
  'AI spend management',
  'AI cost management',
  'AI cost optimization',
  'cost per agent run',
  'ROI per AI agent',
  'AI agent cost tracking',
  'AI value measurement',
  'AI budget tracking',
  'AI FinOps',
  'LLM cost tracking',
]

/** The kind of software OpenLIT is: the JSON-LD applicationSubCategory. */
export const HOME_APP_CATEGORY = 'AI cost and ROI platform for AI agents'

/** What OpenLIT does, one item per feature: the JSON-LD featureList on every page. */
export const HOME_FEATURE_LIST = [
  'Cost, value and ROI per AI agent',
  'AI gateway with caching, budgets and fallbacks',
  'AI assistant that debugs runs and builds dashboards, evals and alerts',
  'Agent run explorer with the cost of every model and tool call',
  'AI cost dashboards by agent, model, team and customer',
  'Topics: what users ask your AI and what each topic costs',
  'Cost savings ranked by size, tested before they ship',
  'AI cost alerts to Slack, Teams, PagerDuty and email',
  'LLM evaluations with 42 presets',
  'Experiments that compare quality and cost against a baseline',
  'Test datasets from production traffic',
  'Shared skills, prompts and MCP servers for every agent',
  'Reads ClickHouse, Grafana Tempo, Prometheus and Loki in place',
]

/** Words in the site-wide JSON-LD (organization, founder, software). */
export const HOME_SCHEMA = {
  /** Organization and founder knowsAbout, and the organization's keywords. */
  knowsAbout: [
    'AI cost and ROI',
    'AI ROI measurement',
    'AI cost management',
    'AI spend optimization',
    'AI FinOps',
    'AI agent cost tracking',
    'LLM cost tracking',
    'AI gateways',
    'AI agent observability',
    'LLM observability',
    'LLM evaluation',
    'Prompt management',
  ],
  /** The SoftwareApplication's alternateName. */
  alternateName: [
    'OpenLIT AI cost and ROI platform',
    'OpenLIT AI gateway',
    'OpenLIT AI agent observability platform',
    'OpenLIT LLM observability platform',
  ],
  docsName: 'OpenLIT documentation',
  founderTitle: 'Founder',
}

export const HOME_HERO = {
  /** The h1, read as one sentence: "Same agent. Smaller bill. Better ROI." */
  line: 'Same agent. Smaller bill.',
  pixel: 'Better ROI',
}

export const HOME_SECTIONS = {
  monitor: { title: 'Cost and value, per run' },
  stats: { title: 'What teams see' },
  why: { title: 'Why OpenLIT' },
  team: {
    title: 'For every team',
    sub: 'From a two-person startup to a global enterprise.',
  },
  faq: { title: 'Questions' },
}

/** Measured outcomes from OpenLIT teams. */
export const HOME_STATS: StatItem[] = [
  {
    value: '47%',
    tag: 'ROI',
    meter: 47,
    label: 'higher ROI per AI agent once every run is tied to an outcome',
  },
  {
    value: '24%',
    tag: 'Cost',
    meter: 24,
    label: 'lower cost per agent run after the first round of cuts',
  },
  {
    value: '86%',
    tag: 'Waste',
    meter: 86,
    label: 'less wasted AI spend on runs that bring nothing back',
  },
]

export const HOME_PILLARS = [
  {
    title: 'Bring your data',
    body: 'Already logging your AI calls? Connect the store you have. Nothing moves, nothing to rewrite.',
  },
  {
    title: 'Or instrument in minutes',
    body: 'One line of SDK, or send calls through the Gateway. Every call is priced from day one.',
  },
  {
    title: 'We measure the value',
    body: 'What each agent costs, what it brings back, and where to cut AI spend, worked out for you.',
  },
]

/** Answer-first, 50 to 100 words each, phrased the way people search. */
export const HOME_FAQ: FaqItem[] = [
  {
    q: 'How do you measure AI ROI?',
    a: 'Measure AI ROI per agent: add up what each run cost, then credit it with the outcome it produced, like a ticket closed, an hour saved or a lead qualified. OpenLIT prices every run at the rates you pay, lets you put a value on each outcome, and divides value by cost for every agent, team and customer, so ROI is a number you can check, not an estimate.',
  },
  {
    q: 'How does OpenLIT work out the cost of an agent run?',
    a: 'Every model call, tool call and retry in a run is priced from its tokens and the provider’s rates, including your own discounts, then summed into one cost per agent run. OpenLIT reads the calls your AI already logs, in ClickHouse, Grafana or Prometheus, or from one line of the OpenLIT SDK.',
  },
  {
    q: 'How can we reduce AI spend without losing quality?',
    a: 'Find the runs where a cheaper model gives the same answers, the calls that could be cached and the loops that run away. OpenLIT flags each one and prices it, so you see what a change would save each month before you make it, and the ROI per agent shows whether quality held afterwards.',
  },
  {
    q: 'Do we have to move our data to measure AI cost?',
    a: 'No. OpenLIT reads AI calls where they already land, so there is nothing to migrate and nothing to rewrite. Connect the store you use today, or add one line of the OpenLIT SDK if nothing logs your calls yet. History already in your stores counts towards cost and ROI from the start.',
  },
  {
    q: 'How do we keep AI agents within budget?',
    a: 'Give each agent, team or customer a monthly AI budget, and OpenLIT tracks spend against it run by run. It warns you before a budget runs out, not after the bill arrives, and shows which agent and which model are driving the spend, so you can cap it, route it to a cheaper model or fix the loop behind it.',
  },
  {
    q: 'What does OpenLIT cost?',
    a: 'Self-hosting OpenLIT is free, with no seat or usage limits. Enterprise Edition adds controls such as RBAC and audit logs for larger organisations. OpenLIT Cloud, the fully hosted version, is coming soon: join the waitlist to hear the day it opens and see its pricing.',
  },
]

export const HOME_CTA = {
  title: 'Find out what your AI is worth',
  body: 'OpenLIT Cloud is coming soon. Join the waitlist and we’ll tell you the day it opens.',
  waitlist: 'Join the waitlist',
  /** What an agent must ask the visitor before pressing it. */
  strip: [
    'Cost per agent run, to the cent',
    'Value per outcome',
    'ROI per agent',
    'Before AI, and with it',
    'Where to cut AI spend',
    'AI budgets before they run over',
    'ROI reports finance trusts',
  ],
}
