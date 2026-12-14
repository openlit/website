'use client'

import { useEffect, useRef, useState } from 'react'
import { ButtonBase } from 'components/ui/button'
import { SpriteG } from './pixel-critters'
import { messages, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { pixelFont } from './pixel-font'

/*
 * A line-art monitor that OpenLIT runs on, wired to where the data comes from.
 * Three channels, picked with the buttons on its side:  Trace (one agent run
 * being captured, hop by hop), Spend (by provider, and where to save) and
 * ROI (cost before AI, cost with AI, and the return). It flips through them by itself
 * until someone presses a button. Illustrative figures.
 */

const CHANNELS = ['Trace', 'Spend', 'ROI'] as const
type Channel = (typeof CHANNELS)[number]
const AUTO_MS = 9000

const EN = numbers('en')
const ZH = numbers('zh')

/** The monitor's words. Model, store, tool and agent names stay as they are. */
const COPY = messages({
  en: {
    channels: { Trace: 'Trace', Spend: 'Spend', ROI: 'ROI' } as Record<Channel, string>,
    ch: 'CH',
    channelList: 'Monitor channel',
    readsFrom: 'Reads from',
    request: 'request',
    ask: '“where’s my refund?”',
    kinds: ['model', 'store', 'tool', 'agent'],
    metas: [
      '',
      `812 tok · ${EN.usd(0.0031, 4)}`,
      `6 docs · ${EN.ms(42)}`,
      EN.ms(120),
      EN.usd(0.0002, 4),
      `${EN.compact(1100)} tok · ${EN.usd(0.004, 4)}`,
    ],
    byProvider: 'SPEND BY PROVIDER · THIS MONTH',
    whereToSave: 'WHERE TO SAVE',
    perMonth: '/MO',
    fixes: [
      ['gpt-4o → gpt-4o-mini on yes/no checks', EN.per(EN.usdSigned(-2140), 'mo')],
      ['cache kb.refunds lookups', EN.per(EN.usdSigned(-1320), 'mo')],
      [`trim ${EN.compact(8000)}-token system prompt`, EN.per(EN.usdSigned(-850), 'mo')],
    ],
    stats: [
      { label: 'COST BEFORE AI', note: 'per month, by hand' },
      { label: 'COST WITH AI', note: `${EN.usd(12_840)} AI + review` },
      { label: 'ROI', note: 'saved ÷ AI spend' },
    ],
    weeks: 'BEFORE AI VS WITH AI · 12 WK',
    before: 'BEFORE',
    withAi: 'WITH AI',
    byAgent: 'ROI BY AGENT',
    saved: 'SAVED THIS MONTH:',
    agents: '3 agents',
  },
  zh: {
    channels: { Trace: '链路', Spend: '花费', ROI: 'ROI' },
    ch: '频道',
    channelList: '监视器频道',
    readsFrom: '数据来源',
    request: '请求',
    ask: '“我的退款到哪了？”',
    kinds: ['模型', '存储', '工具', '智能体'],
    metas: [
      '',
      `812 token · ${ZH.usd(0.0031, 4)}`,
      `6 篇文档 · ${ZH.ms(42)}`,
      ZH.ms(120),
      ZH.usd(0.0002, 4),
      `${ZH.compact(1100)} token · ${ZH.usd(0.004, 4)}`,
    ],
    byProvider: '各供应商花费 · 本月',
    whereToSave: '可以省在哪',
    perMonth: '/月',
    fixes: [
      ['是/否判断从 gpt-4o 换成 gpt-4o-mini', ZH.per(ZH.usdSigned(-2140), 'mo')],
      ['缓存 kb.refunds 查询', ZH.per(ZH.usdSigned(-1320), 'mo')],
      [`精简 ${ZH.compact(8000)} token 的系统提示词`, ZH.per(ZH.usdSigned(-850), 'mo')],
    ],
    stats: [
      { label: '用 AI 之前的成本', note: '每月，全靠人工' },
      { label: '用 AI 之后的成本', note: `${ZH.usd(12_840)} AI + 人工复核` },
      { label: 'ROI', note: '节省 ÷ AI 花费' },
    ],
    weeks: '用 AI 前后对比 · 12 周',
    before: '之前',
    withAi: '用 AI',
    byAgent: '各智能体 ROI',
    saved: '本月节省：',
    agents: '3 个智能体',
  },
})
type Copy = (typeof COPY)['en']

/** Small screen labels: the pixel font, or a bold one (a touch bigger) for scripts it lacks. */
const tiny = (locale: Locale) =>
  locale === 'zh'
    ? 'font-bold text-[clamp(7px,1.15cqi,10px)]'
    : `${pixelFont.className} text-[clamp(5px,0.9cqi,7px)]`

/** keep: show the logo in its own colours (its file has a filled backdrop). */
type Src = { name: string; logo?: string; keep?: boolean }
const I = '/static/images/integrations'
// Where your data already lives: OpenLIT reads it in place.
const SOURCES_LEFT: Src[] = [
  { name: 'ClickHouse', logo: '/static/images/datasources/clickhouse-mono.svg' },
  { name: 'Grafana', logo: '/static/images/datasources/grafana.svg' },
  { name: 'Prometheus', logo: '/static/images/datasources/prometheus.svg' },
  { name: 'Cursor', logo: `${I}/cursor.svg` },
]
// The providers your agents call.
const SOURCES_RIGHT: Src[] = [
  { name: 'OpenAI', logo: `${I}/openai.svg` },
  { name: 'Claude', logo: '/static/images/agents/claude.svg' },
  { name: 'Gemini', logo: `${I}/googleaistudio.svg` },
  { name: 'Mistral', logo: `${I}/mistral.svg` },
]
// Or set it up fresh.
const SOURCES_TOP: Src[] = [
  { name: 'OpenTelemetry', logo: '/static/images/integrations/opentelemetry.svg' },
  { name: 'OpenLIT SDK', logo: '/static/images/openlit-logo.svg' },
]

function Logo({ s }: { s: Src }) {
  return (
    <span className="lm-tag" title={s.name}>
      {s.logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- small svg logos
        <img
          src={s.logo}
          alt={s.name}
          width={18}
          height={18}
          loading="lazy"
          className={s.keep ? 'lm-logo-keep' : 'lm-logo'}
        />
      ) : (
        <span className="lm-logo-text">{s.name}</span>
      )}
    </span>
  )
}

export default function RoiMonitor({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const px = locale === 'zh' ? 'font-bold' : pixelFont.className
  const [ch, setCh] = useState<Channel>('Trace')
  const [held, setHeld] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  // Flip channels by itself while on screen, until someone picks one.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (held || !seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(
      () => setCh((c) => CHANNELS[(CHANNELS.indexOf(c) + 1) % CHANNELS.length]),
      AUTO_MS
    )
    return () => window.clearInterval(id)
  }, [held, seen])

  const pick = (c: Channel) => {
    setHeld(true)
    setCh(c)
  }

  return (
    <div ref={box} className={`lm ${seen ? '' : 'why-off'}`}>
      {/* Wires in from the top. */}
      <div aria-hidden="true" className="lm-top">
        {SOURCES_TOP.map((s) => (
          <span key={s.name} className="lm-wire-v">
            <Logo s={s} />
            <span className="lm-diamond" />
          </span>
        ))}
      </div>
      <div className="lm-row">
        <div aria-hidden="true" className="lm-side lm-side-l">
          {SOURCES_LEFT.map((s) => (
            <span key={s.name} className="lm-wire-h">
              <Logo s={s} />
              <span className="lm-diamond" />
            </span>
          ))}
        </div>

        <div className="lm-body">
          <div className="lm-case">
            <div className="lm-frame">
              <div className="lm-screen">
                <div
                  className={`${pixelFont.className} lm-bar flex items-center justify-between text-[clamp(6px,1.1cqi,8px)] leading-none`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="lm-led" />
                    OPENLIT
                  </span>
                  <span>
                    {t.ch} {CHANNELS.indexOf(ch) + 1} · {t.channels[ch].toUpperCase()}
                  </span>
                </div>
                {/* All three share one cell, so the screen keeps its size. */}
                <div className="grid grid-cols-[minmax(0,1fr)]">
                  {CHANNELS.map((c) => (
                    <div
                      key={c === ch ? `${c}-on` : c}
                      role="tabpanel"
                      aria-label={t.channels[c]}
                      aria-hidden={c === ch ? undefined : true}
                      inert={c !== ch}
                      className={`col-start-1 row-start-1 min-w-0 ${c === ch ? 'lm-switch' : 'invisible'}`}
                    >
                      {c === 'Trace' && <TraceScreen t={t} />}
                      {c === 'Spend' && <SpendScreen t={t} locale={locale} />}
                      {c === 'ROI' && <RoiScreen t={t} locale={locale} />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* The channel buttons, on the case's side. */}
            <div role="tablist" aria-label={t.channelList} className="lm-buttons">
              {CHANNELS.map((c, i) => (
                <ButtonBase
                  key={c}
                  role="tab"
                  aria-selected={c === ch}
                  onClick={() => pick(c)}
                  className={`lm-btn ${px}`}
                >
                  <span className="lm-btn-n">{i + 1}</span>
                  {t.channels[c]}
                </ButtonBase>
              ))}
              <span aria-hidden="true" className="lm-knob" />
            </div>
          </div>
          <div aria-hidden="true" className="lm-base">
            <span className="lm-grille" />
            {/* The maker's name, where a TV puts its brand. */}
            <span className={`${pixelFont.className} lm-brand`}>OpenLIT</span>
            <span className="lm-grille" />
          </div>
          <div aria-hidden="true" className="lm-feet">
            <i />
            <i />
          </div>
        </div>

        <div aria-hidden="true" className="lm-side lm-side-r">
          {SOURCES_RIGHT.map((s) => (
            <span key={s.name} className="lm-wire-h">
              <span className="lm-diamond" />
              <Logo s={s} />
            </span>
          ))}
        </div>
      </div>
      {/* Phones: the sources, as a row of logos under the monitor. */}
      <ul aria-label={t.readsFrom} className="lm-strip mt-6 lg:hidden">
        {[...SOURCES_TOP, ...SOURCES_LEFT, ...SOURCES_RIGHT].map((s) => (
          <li key={s.name}>
            <Logo s={s} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ─── Channel 1: one agent run, captured hop by hop ─────────────────────── */

const LOOP = 8
type Kind = 'agent' | 'llm' | 'store' | 'tool'
const KIND: Record<Kind, string> = {
  agent: 'var(--px-good)',
  llm: '#fa7904',
  store: 'var(--px-blue)',
  tool: 'var(--px-teal)',
}
const NODES = [
  { label: 'claude-sonnet', y: 46 },
  { label: 'kb.refunds', y: 112 },
  { label: 'lookup_order', y: 178 },
  { label: 'triage', y: 244 },
]
const HOPS: {
  at: number
  len: number
  span: string
  kind: Kind
  node: number | null
}[] = [
  { at: 0, len: 6.2, span: 'invoke_agent support-bot', kind: 'agent', node: null },
  { at: 0.8, len: 1, span: 'chat claude-sonnet', kind: 'llm', node: 0 },
  { at: 2, len: 0.5, span: 'retrieve kb.refunds', kind: 'store', node: 1 },
  { at: 2.7, len: 0.7, span: 'execute_tool lookup_order', kind: 'tool', node: 2 },
  { at: 3.6, len: 1, span: 'invoke_agent triage', kind: 'agent', node: 3 },
  {
    at: 4.8,
    len: 1.2,
    span: 'chat claude-sonnet',
    kind: 'llm',
    node: 0,
  },
]
const AX = 330
const AY = 150
const NX = 550
const wire = (y: number) => `M${AX + 34} ${AY} H${AX + 110} V${y} H${NX}`

function TraceScreen({ t }: { t: Copy }) {
  return (
    <div>
      <svg viewBox="0 0 760 290" className="block w-full" shapeRendering="crispEdges">
        <path d={`M170 ${AY} H${AX - 34}`} className="ar-wire" />
        {NODES.map((n) => (
          <path key={n.label} d={wire(n.y)} className="ar-wire" />
        ))}
        <rect x={10} y={AY - 26} width={160} height={52} className="ar-node" />
        <text x={90} y={AY - 3} textAnchor="middle" className="ar-label">
          {t.request}
        </text>
        <text x={90} y={AY + 14} textAnchor="middle" className="ar-sub">
          {t.ask}
        </text>
        <rect x={AX - 34} y={AY - 40} width={68} height={80} className="ar-node ar-agent" />
        <SpriteG name="bot" x={AX} y={AY + 28} px={4} />
        <text x={AX} y={AY + 60} textAnchor="middle" className="ar-label">
          support-bot
        </text>
        {NODES.map((n, i) => (
          <g key={n.label}>
            <rect x={NX} y={n.y - 22} width={200} height={44} className="ar-node" />
            <text x={NX + 12} y={n.y - 3} className="ar-label">
              {n.label}
            </text>
            <text x={NX + 12} y={n.y + 13} className="ar-sub">
              {t.kinds[i]}
            </text>
          </g>
        ))}
        {HOPS.map((h, i) => (
          <rect
            key={i}
            width={10}
            height={10}
            x={-5}
            y={-5}
            className="ar-packet"
            style={{
              fill: KIND[h.kind],
              offsetPath: `path('${h.node === null ? `M170 ${AY} H${AX - 34}` : wire(NODES[h.node].y)}')`,
              animationDelay: `${h.at}s`,
            }}
          />
        ))}
        {HOPS.map((h, i) => ({ ...h, meta: t.metas[i] }))
          .filter((h) => h.node !== null)
          .map((h, i) => (
            <text
              key={i}
              x={NX + 190}
              y={NODES[h.node as number].y + 13}
              textAnchor="end"
              className="ar-meta"
              style={{ fill: KIND[h.kind], animationDelay: `${h.at + 0.7}s` }}
            >
              {h.meta}
            </text>
          ))}
      </svg>
      <ul className="border-(--lm-box-line) mt-2 flex flex-col gap-1 border-t border-dashed pt-2.5">
        {HOPS.map((h, i) => (
          <li
            key={i}
            className="grid grid-cols-[minmax(0,7.5rem)_1fr] items-center gap-2 font-mono text-[clamp(8px,1.35cqi,11px)] leading-tight sm:grid-cols-[minmax(0,13rem)_1fr]"
          >
            <span className={`truncate text-fp-ink2 ${h.node === null ? '' : 'ps-3'}`}>
              {h.span}
            </span>
            <span className="relative h-2.5">
              <span
                className="ar-bar absolute inset-y-0"
                style={{
                  left: `${(h.at / LOOP) * 100}%`,
                  width: `${(h.len / LOOP) * 100}%`,
                  background: KIND[h.kind],
                  animationDelay: `${h.at}s`,
                }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ─── Channel 2: spend by provider, and where it can drop ──────────────── */

const SPEND = [
  { name: 'OpenAI', logo: `${I}/openai.svg`, keep: false, model: 'gpt-4o', cost: 5420, share: 100 },
  {
    name: 'Claude',
    logo: '/static/images/agents/claude.svg',
    keep: false,
    model: 'claude-sonnet',
    cost: 4180,
    share: 77,
  },
  {
    name: 'Gemini',
    logo: `${I}/googleaistudio.svg`,
    keep: false,
    model: 'gemini-2.5-flash',
    cost: 2160,
    share: 40,
  },
  {
    name: 'Mistral',
    logo: `${I}/mistral.svg`,
    keep: false,
    model: 'mistral-small',
    cost: 1080,
    share: 20,
  },
]

function SpendScreen({ t, locale }: { t: Copy; locale: Locale }) {
  const fmt = numbers(locale)
  return (
    <div className="flex flex-col gap-2">
      <div className="lm-box">
        <div className={`${tiny(locale)} flex justify-between leading-none text-fp-ink3`}>
          <span>{t.byProvider}</span>
          <span className="text-fp-ink">{fmt.usd(12_840)}</span>
        </div>
        <ul className="mt-3 flex flex-col gap-[clamp(0.35rem,1cqi,0.6rem)] font-mono text-[clamp(8px,1.35cqi,11.5px)] leading-tight">
          {SPEND.map((p) => (
            <li
              key={p.name}
              className="grid grid-cols-[1rem_minmax(0,5.5rem)_1fr_3.25rem] items-center gap-2 sm:grid-cols-[1.1rem_minmax(0,7.5rem)_1fr_4rem]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small svg logos */}
              <img
                src={p.logo}
                alt={p.name}
                width={16}
                height={16}
                loading="lazy"
                className="lm-logo size-4"
              />
              <span className="truncate text-fp-ink2">{p.model}</span>
              <span className="bg-(--lm-track) h-2.5">
                <span className="block h-full bg-[#fa7904]" style={{ width: `${p.share}%` }} />
              </span>
              <span className="text-end text-fp-ink">{fmt.usd(p.cost)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="lm-box">
        <div className={`${tiny(locale)} flex justify-between leading-none text-fp-ink3`}>
          <span>{t.whereToSave}</span>
          <span className="text-(--px-good)">
            {fmt.usdSigned(-4310)}
            {t.perMonth}
          </span>
        </div>
        <ul className="mt-2.5 flex flex-col gap-1.5 font-mono text-[clamp(8px,1.35cqi,11.5px)] leading-tight">
          {t.fixes.map(([what, save]) => (
            <li key={what} className="flex justify-between gap-3">
              <span className="truncate text-fp-ink2">&gt; {what}</span>
              <span className="text-(--px-good) shrink-0">{save}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ─── Channel 3: what it cost and brought back ──────────────────────────── */

// What the same work cost before AI, what it costs with AI (AI spend plus
// the people still in the loop), and the return on the AI spend.
const STATS: { usd?: number; text?: string; color: string }[] = [
  { usd: 58_400, color: 'var(--fp-ink)' },
  { usd: 14_960, color: 'var(--px-good)' },
  { text: '3.4X', color: 'var(--px-orange)' },
]
// Twelve weeks: the cost before AI, and with AI, as a share of the tallest.
const WEEKS = [
  [96, 78],
  [98, 70],
  [97, 61],
  [100, 52],
  [99, 45],
  [98, 40],
  [100, 36],
  [99, 33],
  [98, 30],
  [100, 28],
  [99, 27],
  [100, 26],
]
const AGENTS = [
  { name: 'support-bot', roi: '4.8X', up: true },
  { name: 'rag-search', roi: '3.1X', up: true },
  { name: 'code-review', roi: '2.0X', up: false },
]

function RoiScreen({ t, locale }: { t: Copy; locale: Locale }) {
  const fmt = numbers(locale)
  return (
    <div>
      <dl className="grid grid-cols-3 gap-2">
        {STATS.map((s, i) => (
          <div key={s.color} className="lm-box">
            <dt className={`${tiny(locale)} leading-none text-fp-ink3`}>{t.stats[i].label}</dt>
            <dd
              className={`${pixelFont.className} mt-[0.6em] text-[clamp(9px,2.2cqi,18px)] leading-none`}
              style={{ color: s.color }}
            >
              {s.usd == null ? s.text : fmt.usd(s.usd)}
            </dd>
            <dd className="mt-[0.5em] hidden font-mono text-[clamp(8px,1.2cqi,11px)] leading-tight text-fp-ink3 sm:block">
              {t.stats[i].note}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="lm-box">
          <p className={`${tiny(locale)} leading-none text-fp-ink3`}>{t.weeks}</p>
          <p className={`${tiny(locale)} mt-1.5 flex gap-3 leading-none text-fp-ink3`}>
            <span className="flex items-center gap-1">
              <i className="bg-(--lm-muted) size-1.5" /> {t.before}
            </span>
            <span className="flex items-center gap-1">
              <i className="bg-(--px-good) size-1.5" /> {t.withAi}
            </span>
          </p>
          <div className="mt-2.5 flex h-[clamp(3.5rem,13cqi,7rem)] items-end gap-[3px]">
            {WEEKS.map(([before, withAi], i) => (
              <div key={i} className="flex h-full flex-1 items-end gap-px">
                <span className="bg-(--lm-muted) flex-1" style={{ height: `${before}%` }} />
                <span className="bg-(--px-good) flex-1" style={{ height: `${withAi}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="lm-box">
          <p className={`${tiny(locale)} leading-none text-fp-ink3`}>{t.byAgent}</p>
          <ul className="mt-2 flex flex-col gap-1.5 font-mono text-[clamp(8px,1.35cqi,11.5px)] leading-tight">
            {AGENTS.map((a) => (
              <li key={a.name} className="flex items-baseline justify-between gap-2">
                <span className="truncate">{a.name}</span>
                <span className={a.up ? 'text-(--px-good)' : 'text-(--px-bad)'}>
                  {a.roi} {a.up ? '▲' : '▼'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-2 truncate font-mono text-[clamp(8px,1.35cqi,11.5px)] text-fp-ink2">
        &gt; {t.saved} <span className="text-(--px-orange)">{fmt.usd(43_440)}</span> · {t.agents}
        <span className="lm-cursor" />
      </p>
    </div>
  )
}
