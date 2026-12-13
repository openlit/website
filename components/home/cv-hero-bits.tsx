'use client'

import { useContext, useEffect, useState } from 'react'
import { CheckIcon } from 'lucide-react'
import Link from 'next/link'
import { GithubContext } from 'contexts/github'
import { GET_STARTED_URL } from '@/components/shell/links'
import { WaitlistButton } from '@/components/shell/waitlist'
import { Button } from '@/components/ui/button'
import { HOME_CTA } from '@/data/home'
import { HOME_CTA_ZH } from '@/data/home.zh'
import { messages, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { AGENTS, AgentLogo } from './agent-logos'

/**
 * What "Onboard your agent to OpenLIT" copies: the prompt openlit-platform's
 * home gives a coding agent (plugins/gateway/ui/start.tsx), with the
 * project's own URLs left for the agent to ask for, since the site has none.
 */
// i18n-ignore: read by a coding agent, so English in every language
const ONBOARD_PROMPT = `Connect this app's AI calls to OpenLIT, so OpenLIT can measure what they cost and what they're worth, and find savings.

1. Find where the app calls AI models (the OpenAI, Anthropic or Google GenAI SDKs, or a framework built on them).

2. Preferred: send those calls through OpenLIT's Gateway. Point each SDK's base URL at my OpenLIT Gateway's OpenAI, Anthropic or Google GenAI endpoint (ask me for my OpenLIT URL). Use an OpenLIT gateway key as the SDK's API key, read from the OPENLIT_API_KEY environment variable; never write a key in code. Keep the app's existing model ID.

3. Where a call can't go through the Gateway, instrument the app with OpenTelemetry instead: the OpenLIT SDK (pip install openlit, then openlit.init(); or npm install openlit) or any OpenTelemetry GenAI instrumentation, exporting OTLP/HTTP to my OpenLIT's /otlp endpoint with the header Authorization=Bearer and an OpenLIT API key from the environment.

4. If the app already sends OpenTelemetry to a store (Grafana, ClickHouse or another), leave it as it is and tell me to connect that store to OpenLIT as a data source.

5. Run the app once, and tell me which calls now reach OpenLIT and which don't.

Docs: ${GET_STARTED_URL}`

const COPY = messages({
  en: {
    onboard: 'Onboard your agent to OpenLIT',
    onboardTitle:
      'Copies a prompt for Claude Code, Codex or another coding agent that connects your app to OpenLIT',
    copied: 'Prompt copied. Paste it into your coding agent.',
    stars: 'GitHub stars',
    noCount: '—',
  },
  zh: {
    onboard: '让你的编程智能体接入 OpenLIT',
    onboardTitle:
      '复制一段提示词，交给 Claude Code、Codex 等编程智能体，即可把你的应用接入 OpenLIT',
    copied: '提示词已复制，粘贴给你的编程智能体即可。',
    stars: 'GitHub 星标',
    noCount: '…',
  },
})

/**
 * "Onboard your agent to OpenLIT" with the agents' logos, as on the platform's home.
 * The prompt it copies stays in English in every language: it is read by a coding agent.
 */
export function OnboardPill({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(t)
  }, [copied])
  return (
    <>
      <Button
        variant="surface"
        title={t.onboardTitle}
        onClick={() => {
          void navigator.clipboard?.writeText(ONBOARD_PROMPT)
          setCopied(true)
        }}
        className="h-8 gap-2 rounded-full px-3 text-[13px] text-fp-ink focus-visible:ring-2 focus-visible:ring-[#fa7904]/60 sm:h-9 sm:gap-2.5 sm:px-4 sm:text-[15px]"
      >
        {copied ? (
          <>
            <CheckIcon aria-hidden="true" className="text-(--px-good) size-3.5" />
            {t.copied}
          </>
        ) : (
          <>
            {t.onboard}
            <span className="flex items-center gap-1 text-fp-ink2" aria-hidden="true">
              {AGENTS.map((a) => (
                <AgentLogo key={a} agent={a} />
              ))}
            </span>
          </>
        )}
      </Button>
      <span role="status" className="sr-only">
        {copied ? t.copied : ''}
      </span>
    </>
  )
}

export function HeroStars({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const { info } = useContext(GithubContext)
  const n = info?.stargazers_count
  const label = n == null ? null : numbers(locale).compact(n)
  return (
    <a
      href="https://github.com/openlit/openlit"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-fp-ink2 hover:text-fp-ink"
    >
      <span aria-hidden="true" className="text-(--px-good)">
        ★
      </span>
      {/* Reserve the width so the line doesn't move when the count arrives. */}
      <span className="inline-block min-w-[4ch] font-medium tabular-nums text-fp-ink">
        {label ?? t.noCount}
      </span>
      {t.stars}
    </a>
  )
}

/** The hero's two ways in: run it yourself, or let us run it. */
export function HeroCtas({ locale = 'en' }: { locale?: Locale }) {
  const C = locale === 'zh' ? HOME_CTA_ZH : HOME_CTA
  return (
    <WaitlistButton variant="outline" size="lg" className="cta-line w-44 text-fp-ink">
      {C.waitlist}
    </WaitlistButton>
  )
}
