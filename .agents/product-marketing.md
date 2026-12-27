# Product Marketing Context

The marketing skills in `.claude/skills` read this file before they write.
Facts here come from the site's data files (`data/*.ts`); when they change,
change this file in the same commit. Never add a number or a claim that the
data files don't already make.

## Product Overview

- **Name:** OpenLIT
- **One line:** An AI cost and ROI platform for AI agents.
- **What it does:** Prices every AI agent run, ties it to the outcome it
  produced (a ticket closed, an hour saved, a lead qualified) and shows ROI per
  agent, so teams cut wasted AI spend and prove the value of the AI they keep.
- **How it gets the data:** Reads AI calls where they already land (ClickHouse,
  Grafana Tempo, Prometheus, Loki), or from one line of the OpenLIT SDK.
  Nothing to migrate, nothing to rewrite.
- **Also in the product:** AI gateway (LLM routing, fallbacks, caching, budgets, guardrails), AI
  assistant, agent run explorer, cost dashboards, topics, ranked cost savings,
  budget alerts, evaluations, experiments, datasets, shared prompts and MCP
  servers. Full list: `HOME_FEATURE_LIST` in `data/home.ts`.
- **Pricing:** Self-hosted is free with no seat or usage limits. OpenLIT Cloud
  is on a waitlist: Free at $0 (one seat, up to 50M tokens
  tracked a month), Pro at $49 a month and Max at $199 a month. Enterprise is priced
  with each customer, hosted or self-hosted with a license key
  (`data/pricing.ts`).

## Target Audience

- Teams running AI agents in production who are asked "what is our AI worth?"
- Engineering leads who own the AI bill; finance and leadership who sign it off.
- From two-person startups to large enterprises.

## Problems & Pain Points

- Everyone can see what each model costs; nobody can say what any of it earned.
- Budget reviews run on gut feel ("cut 30% of AI spend: which 30%?").
- Agents that cost the same do very different amounts of good, and nobody can
  tell which.
- The bill arrives after the money is spent.

## Competitive Landscape

Comparison pages (`data/comparisons.ts`): Langfuse, LangSmith, Arize Phoenix,
Helicone, Braintrust, Comet Opik, Datadog, OpenLLMetry.

**How we compare:** features, value and cost only. Never call any tool, ours
included, "more mature", "better", "more reliable" or "better at scale"
(`lib/compare-wording.test.ts` fails the build on that wording).

## Differentiation

- Measures value, not only spend: cost per run, value per outcome, ROI per agent.
- Prices runs at the rates the team actually pays, discounts included.
- Shows what a change would save before it ships, then whether quality held.
- Works on the data the team already stores.

## Customer Language

Use the words buyers use: AI cost, AI spend, ROI per agent, cost per run,
wasted spend, budget, value, outcome, "show finance the value".

## Brand Voice

- Plain, short, specific. A number or an example beats an adjective.
- Talks about cost savings and measurable value, never about being "better".
- Retro pixel look on the site; the words stay sober.
- **Never in copy:** OpenTelemetry, OTel or "open source" (the OTel logo may
  stay where it already is). No text written only for agents or crawlers.

## Proof Points

Use only numbers already published in `data/*.ts`, with their exact wording
(for example the stats in `HOME_STATS`). If a draft needs a new number, ask for
its source first.

## Goals

- Cloud waitlist sign-ups, self-hosted installs, GitHub stars.
- Get cited in AI answers for AI cost, AI ROI and agent cost tracking.

## Learnings

- (Add dated notes here when a page, post or test teaches something.)
