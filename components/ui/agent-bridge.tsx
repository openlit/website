'use client'

import { useEffect } from 'react'
import type { AgentAction } from '@ui-sdk/react/agent'
import { splitLocale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'

/*
 * Connects AI agents to the page, as the product does (UI SDK's agent
 * bridge). An agent reads every UI SDK component on the page (buttons and
 * links, FAQ answers, tabs) with snapshot(), and acts on them by label with
 * act(). Browsers that support WebMCP get the same tools.
 *
 * Policy: an agent may do what a visitor could do here, except controls
 * marked `data-agent-confirm` (anything that sends something on the
 * visitor's behalf, like an email), which wait for the person to say yes.
 * Mark regions agents must not see with `data-agent-hidden`.
 *
 * It starts after the first paint, off the critical path: the bridge finds
 * the components already on the page and registers new ones as they mount.
 */

let started = false

export function AgentBridge() {
  useEffect(() => {
    if (started) return
    started = true
    let unregister: (() => void) | undefined

    const start = async () => {
      const { createAgent, registerTools } = await import('@ui-sdk/react/agent')
      // The page's language, from its path.
      const words = ui(splitLocale(window.location.pathname).locale)
      // Steps the person said yes to, so the WebMCP check below can tell.
      const approved = new Set<string>()
      const key = (step: AgentAction) =>
        `${step.ref}|${step.action}|${JSON.stringify(step.args ?? [])}`
      const allow = (step: AgentAction) => {
        if (!step.confirm) return true
        const yes = window.confirm(words.agentConfirm(step.confirm))
        if (yes) approved.add(key(step))
        return yes
      }
      const agent = createAgent({ allow })
      // WebMCP: a browser agent's step runs the bridge's allow (above) first,
      // then this one. A marked step passes only if the person said yes.
      unregister = registerTools(agent, {
        allow: (step) => !step.confirm || approved.delete(key(step)),
      })
      if (process.env.NODE_ENV !== 'production') Object.assign(window, { agent })
    }

    const run = () => void start()
    const idle = window.requestIdleCallback
    const handle =
      typeof idle === 'function' ? idle(run, { timeout: 3000 }) : window.setTimeout(run, 1500)
    return () => {
      if (typeof idle === 'function') window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
      unregister?.()
      started = false
    }
  }, [])
  return null
}
