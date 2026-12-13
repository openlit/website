'use client'

import { useEffect, useRef, useState } from 'react'
import { messages, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { pixelFont } from './pixel-font'
import { Sprite } from './pixel-critters'

/*
 * The line under "Why choose OpenLIT": its ending rolls through what OpenLIT
 * is for. Hovering pauses it and shows the next one peeking above. Holds
 * still under reduced motion.
 */

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Run `tick` every `ms` while `el` is on screen. */
function useTicker(
  el: React.RefObject<HTMLElement | null>,
  ms: number,
  tick: () => void,
  paused = false
) {
  const saved = useRef(tick)
  useEffect(() => {
    saved.current = tick
  })
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const node = el.current
    if (!node) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(node)
    return () => io.disconnect()
  }, [el])
  useEffect(() => {
    if (!seen || paused || reduced()) return
    const id = window.setInterval(() => saved.current(), ms)
    return () => window.clearInterval(id)
  }, [seen, paused, ms])
}

/* ─── The words, in every language ──────────────────────────────────────── */

type Alert = { tag: string; title: string; sub: string }
type Save = { what: string; where: string; amount: string }
type Win = { lead: string; money: boolean; base: number; step: number; tail: string }

const EN = numbers('en')
const ZH = numbers('zh')

const COPY = messages({
  en: {
    lead: 'Everything needed to',
    phrases: [
      'see what your AI costs',
      'prove what it’s worth',
      'cut what isn’t',
      'price every agent run',
    ],
    without: 'Without OpenLIT',
    withoutBody:
      'You already see what every model costs. What nobody can say is what any of it earned, so every budget review runs on gut feel.',
    withSide: 'With OpenLIT',
    withBody:
      'Every agent’s cost set against what it delivers: tickets closed, hours saved, bugs caught. ROI per agent, in numbers finance accepts.',
    channel: '#ai-budget · this week',
    unread: (n: number) => `${n} unread`,
    withoutList: 'Questions without OpenLIT',
    withList: 'Value with OpenLIT',
    // Without: teams see the spend fine. What lands in the channel is the
    // question nobody can answer: what did it earn? New ones push in at the top.
    alerts: [
      {
        tag: 'FIN',
        title: `“What did we get for ${EN.usdCompact(48_000)} last month?”`,
        sub: 'Finance, in #ai-budget',
      },
      {
        tag: 'P1',
        title: `support-bot: ${EN.usdCompact(14_000)} spend, value unknown`,
        sub: 'Dashboards show tokens, not outcomes.',
      },
      { tag: 'CFO', title: '“Do we renew the AI budget?”', sub: 'Leadership, in #planning' },
      {
        tag: 'P2',
        title: '3 agents, same cost, no idea which pays off',
        sub: 'Usage is tracked. Return isn’t.',
      },
      { tag: 'FIN', title: '“Cut 30% of AI spend. Which 30%?”', sub: 'Finance, in #ai-budget' },
      {
        tag: 'OPS',
        title: '“Is the agent saving anyone time?”',
        sub: 'Support lead, in #ai-budget',
      },
    ] as Alert[],
    // With: what each agent costs, set against what it brings back.
    saves: [
      {
        what: `Resolved ${EN.int(3120)} tickets`,
        where: `support-bot · ${EN.usdCompact(4100)} spend`,
        amount: '4.8× ROI',
      },
      {
        what: 'Saved 410 analyst hours',
        where: `rag-search · ${EN.usdCompact(3600)} spend`,
        amount: '3.1× ROI',
      },
      {
        what: 'Caught 96 bugs before release',
        where: `code-review · ${EN.usdCompact(5100)} spend`,
        amount: '2.0× ROI',
      },
      {
        what: 'Cheaper model, same answers',
        where: 'triage · found by OpenLIT',
        amount: EN.per(EN.usdSigned(-680), 'mo'),
      },
    ] as Save[],
    wins: [
      { lead: 'Returned', money: true, base: 9840, step: 31, tail: 'in value today' },
      { lead: 'Priced', money: false, base: 48210, step: 23, tail: 'agent runs today' },
      { lead: 'Found', money: true, base: 4310, step: 3, tail: 'a month to cut' },
    ] as Win[],
  },
  zh: {
    lead: '一个平台，',
    phrases: ['看清 AI 花了多少', '证明它值多少', '砍掉不值的', '为每次智能体运行定价'],
    without: '没有 OpenLIT',
    withoutBody:
      '每个模型花了多少，你早就看得到。没人说得清的是，这些钱到底换来了什么，于是每次预算评审都只能凭感觉。',
    withSide: '有了 OpenLIT',
    withBody:
      '每个智能体的成本，对照它交付的成果：关掉的工单、省下的工时、拦住的 bug。每个智能体的 ROI，都是财务认可的数字。',
    channel: '#ai-budget · 本周',
    unread: (n: number) => `${n} 条未读`,
    withoutList: '没有 OpenLIT 时的问题',
    withList: '有了 OpenLIT 后的价值',
    alerts: [
      {
        tag: '财务',
        title: `“上个月花的 ${ZH.usdCompact(48_000)}，换来了什么？”`,
        sub: '财务，在 #ai-budget',
      },
      {
        tag: 'P1',
        title: `support-bot：花费 ${ZH.usdCompact(14_000)}，价值未知`,
        sub: '仪表盘只显示 token，看不到成果。',
      },
      { tag: 'CFO', title: '“AI 预算还续不续？”', sub: '管理层，在 #planning' },
      {
        tag: 'P2',
        title: '3 个智能体，成本一样，不知道哪个划算',
        sub: '用量有记录，回报没有。',
      },
      { tag: '财务', title: '“AI 开销砍掉 30%。砍哪 30%？”', sub: '财务，在 #ai-budget' },
      { tag: '运营', title: '“这个智能体到底省没省人力？”', sub: '客服负责人，在 #ai-budget' },
    ],
    saves: [
      {
        what: `解决了 ${ZH.int(3120)} 张工单`,
        where: `support-bot · 花费 ${ZH.usdCompact(4100)}`,
        amount: '4.8× ROI',
      },
      {
        what: '节省 410 个分析师工时',
        where: `rag-search · 花费 ${ZH.usdCompact(3600)}`,
        amount: '3.1× ROI',
      },
      {
        what: '发布前拦住 96 个 bug',
        where: `code-review · 花费 ${ZH.usdCompact(5100)}`,
        amount: '2.0× ROI',
      },
      {
        what: '换更便宜的模型，答案不变',
        where: 'triage · 由 OpenLIT 发现',
        amount: ZH.per(ZH.usdSigned(-680), 'mo'),
      },
    ],
    wins: [
      { lead: '今日创造价值', money: true, base: 9840, step: 31, tail: '' },
      { lead: '今日已定价', money: false, base: 48210, step: 23, tail: '次智能体运行' },
      { lead: '每月可省', money: true, base: 4310, step: 3, tail: '' },
    ],
  },
})

/* ─── The line under the heading ────────────────────────────────────────── */

export function WhyLine({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const PHRASES = t.phrases
  const box = useRef<HTMLSpanElement>(null)
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  useTicker(box, 2800, () => setI((n) => (n + 1) % PHRASES.length), hover)
  const next = (i + 1) % PHRASES.length
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
      <span>{t.lead}</span>
      <span
        ref={box}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="why-phrase relative inline-block"
      >
        {/* Hovering shows what comes next, peeking above. */}
        <span aria-hidden="true" className="why-peek">
          {PHRASES[next]}
        </span>
        <span key={i} className="why-now">
          {PHRASES[i]}
        </span>
      </span>
    </span>
  )
}

/* ─── The two panels ────────────────────────────────────────────────────── */

/** An otter sat on a line; `className` puts the line (its top) and the side. */
function Perched({ name, className }: { name: 'stressed' | 'chill'; className: string }) {
  return (
    <div className={`absolute z-10 w-[clamp(4.5rem,7.5cqi,6.25rem)] ${className}`}>
      <Sprite name={name} className="absolute bottom-0 left-0 w-full" />
    </div>
  )
}

/** A status chip, the pixel heading and one plain line, for each side. */
function PanelHead({
  side,
  tone,
  body,
  font,
}: {
  side: string
  tone: 'bad' | 'good'
  body: string
  /** The pixel font, or a bold one for scripts it lacks. */
  font: string
}) {
  return (
    <div>
      <p
        className={`${font} text-[10px] uppercase leading-none ${
          tone === 'bad' ? 'text-(--px-bad)' : 'text-(--px-good)'
        }`}
      >
        &gt; {side}
        <span aria-hidden="true" className="why-caret" />
      </p>
      <p className="mt-5 max-w-md text-[17px] leading-relaxed text-fp-ink">{body}</p>
    </div>
  )
}

/** An old OS window: striped title bar with a close box, scanlines inside. */
function RetroWindow({
  name,
  tone,
  children,
}: {
  name: string
  tone: 'bad' | 'good'
  children: React.ReactNode
}) {
  return (
    <div className="mt-auto border-2 border-fp-ink bg-fp-bg shadow-[6px_6px_0_var(--fp-line2)] dark:border-fp-ink3 dark:bg-[#0c0c10] dark:shadow-[6px_6px_0_#000]">
      <div className="flex items-center gap-2 border-b-2 border-fp-ink px-2 py-1.5 dark:border-fp-ink3">
        <span
          aria-hidden="true"
          className="size-3 flex-none border-2 border-fp-ink dark:border-fp-ink3"
        />
        <span aria-hidden="true" className="why-stripes h-2.5 flex-1" />
        <span
          className={`${pixelFont.className} flex-none text-[8px] uppercase leading-none ${
            tone === 'bad' ? 'text-(--px-bad)' : 'text-(--px-good)'
          }`}
        >
          {name}
        </span>
        <span aria-hidden="true" className="why-stripes h-2.5 flex-1" />
      </div>
      <div className="why-crt relative">{children}</div>
    </div>
  )
}

export default function CfWhy({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const zh = locale === 'zh'
  const font = zh ? 'font-bold' : pixelFont.className
  const { alerts: ALERTS, saves: SAVES, wins: WINS } = t
  const fmt = numbers(locale)
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  // The feed: how many alerts have come in so far.
  const [count, setCount] = useState(3)
  // The counter on the right.
  const [w, setW] = useState(0)
  const [n, setN] = useState(WINS[0].base)
  const ticks = useRef(0)
  // Everything here, CSS loops included, runs only while it's on screen.
  useEffect(() => {
    const node = box.current
    if (!node) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(node)
    return () => io.disconnect()
  }, [])
  useTicker(box, 2600, () => setCount((c) => c + 1))
  useTicker(box, 140, () => {
    ticks.current += 1
    if (ticks.current % 28 === 0) {
      const nx = (w + 1) % WINS.length
      setW(nx)
      setN(WINS[nx].base)
    } else {
      setN((v) => v + Math.ceil(Math.random() * WINS[w].step))
    }
  })
  const win = WINS[w]
  // The newest four, newest first.
  const feed = Array.from({ length: 4 }, (_, i) => {
    const k = count - i
    return { k, ...ALERTS[((k % ALERTS.length) + ALERTS.length) % ALERTS.length] }
  })

  return (
    <div
      ref={box}
      className={`relative grid grid-cols-[minmax(0,1fr)] gap-px bg-fp-line md:grid-cols-2 ${seen ? '' : 'why-off'}`}
    >
      {/* Without */}
      <div className="relative flex flex-col gap-8 bg-fp-bg px-6 py-10 sm:px-10 sm:py-12">
        <Perched name="stressed" className="left-[4%] top-0" />
        <PanelHead tone="bad" side={t.without} body={t.withoutBody} font={font} />
        <RetroWindow name="ai-budget.log" tone="bad">
          <p className="flex items-center justify-between border-b border-fp-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fp-ink3">
            <span>{t.channel}</span>
            <span className="text-(--px-bad)">{t.unread(count + 9)}</span>
          </p>
          <ul
            aria-label={t.withoutList}
            className="h-76 sm:h-68 divide-y divide-fp-line overflow-hidden"
          >
            {feed.map((a, i) => (
              <li
                key={a.k}
                className={`flex items-start gap-3 px-4 py-3 ${i === 0 ? 'why-in' : ''}`}
                style={{ opacity: 1 - i * 0.18 }}
              >
                <span
                  className={`${zh ? 'text-[10px] font-bold' : `${pixelFont.className} text-[7px]`} mt-0.5 w-10 flex-none py-1 text-center leading-none ${
                    a.tag.startsWith('P')
                      ? 'bg-[#e5484d] text-white'
                      : 'border border-fp-line2 text-fp-ink2'
                  }`}
                >
                  {a.tag}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium leading-snug text-fp-ink sm:truncate">
                    {a.title}
                  </span>
                  <span className="block text-[13px] text-fp-ink3 sm:truncate">{a.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </RetroWindow>
      </div>

      {/* With */}
      <div className="relative flex flex-col gap-8 bg-fp-bg px-6 py-10 sm:px-10 sm:py-12">
        <Perched name="chill" className="right-[4%] top-0" />
        <PanelHead tone="good" side={t.withSide} body={t.withBody} font={font} />
        <RetroWindow name="roi.exe" tone="good">
          <p className="flex items-center gap-2 overflow-hidden whitespace-nowrap border-b border-fp-line px-4 py-2 text-[13px] text-fp-ink2">
            <span aria-hidden="true" className="text-(--px-good)">
              ✓
            </span>
            <span key={w} className="why-win inline-flex items-center gap-1.5">
              {win.lead}
              <span
                className={`${pixelFont.className} text-(--px-orange) text-[0.8em] tabular-nums`}
              >
                {win.money ? fmt.usd(n) : fmt.int(n)}
              </span>
              {win.tail}
            </span>
          </p>
          <ul aria-label={t.withList} className="min-h-68 divide-y divide-fp-line">
            {SAVES.map((x) => (
              <li key={x.what} className="flex items-center gap-3 px-4 py-3">
                <span
                  aria-hidden="true"
                  className="flex size-5 flex-none items-center justify-center bg-[#c6f24e] text-[11px] text-[#120c08]"
                >
                  ✓
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium leading-snug text-fp-ink sm:truncate">
                    {x.what}
                  </span>
                  <span className="block truncate font-mono text-[12px] text-fp-ink3">
                    {x.where}
                  </span>
                </span>
                <span className={`${pixelFont.className} text-(--px-good) flex-none text-[10px]`}>
                  {x.amount}
                </span>
              </li>
            ))}
          </ul>
        </RetroWindow>
      </div>
    </div>
  )
}
