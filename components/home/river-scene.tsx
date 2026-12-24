'use client'

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import dynamic from 'next/dynamic'
import { messages, type Locale } from 'lib/i18n/config'
import { cn } from 'lib/utils'
import { numbers } from 'lib/i18n/numbers'
import { ButtonBase } from '@/components/ui/button'
import { SpriteG, type SpriteName } from './pixel-critters'
import { FAR, H, NARROW_VW, NARROW_VX, NEAR, peak, VW, VX, W, WATER } from './river-land'

// The game behind the gate (river-game.tsx): fetched when someone heads for it, never with the page.
const loadGame = () => import('./river-game')
const RiverGame = dynamic(loadGame, { ssr: false })
const preloadGame = () => void loadGame().catch(() => {})

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches
function subscribeReducedMotion(fn: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION)
  mq.addEventListener('change', fn)
  return () => mq.removeEventListener('change', fn)
}

/*
 * The home hero's scene, about AI ROI: same agent, smaller bill.
 *
 * A pixel river at night. The agent's calls float downstream as logs, each
 * with its model and cost, coming in three ways: through OpenLIT's Gateway,
 * from an OpenTelemetry SDK, or from a data source OpenLIT reads. Mid-river
 * stands OpenLIT, which measures every call: a log goes in
 * big and expensive and comes out smaller and cheaper (a cache hit, a
 * cheaper model, a compressed prompt). Both looks of a log move together; a
 * clip at the gate shows the expensive one upstream and the cheap one
 * downstream, and the gate's body hides the seam. Above, two bills: the
 * agent without OpenLIT and with it.
 *
 * A toy too: click the water to send a call of your own, click a critter and
 * it hops and says something. Mouse only and decorative, so the SVG is
 * aria-hidden; the bills are text. The gate is a real button over the drawing:
 * it turns the river into a jump game. Motion is CSS (.rv-* in tailwind.css) and
 * stops under prefers-reduced-motion.
 */

const GX = 800 // the gate's centre
const DRIFT_S = 40
const SPEED = (W + 360) / DRIFT_S
const MAX_SENT = 12
const SCALE = 100 // the bills count each call a hundred times: a busy agent

/** How a call reaches OpenLIT: its Gateway, an OpenTelemetry SDK, or a store OpenLIT reads. */
type Via = 'gateway' | 'sdk' | 'source'
type Pair = {
  via: Via
  before: string
  beforeCost: number
  /** What OpenLIT found, and its figure. */
  after: string
  figure: string
  afterCost: number
}

/** Each way in, with the logos of what sends through it. */
const LANES: { via: Via; y: number; logos: string[] }[] = [
  { via: 'gateway', y: 308, logos: ['/static/images/openlit-logo.svg'] },
  {
    via: 'sdk',
    // SDKs, and tools that export OpenTelemetry themselves, like Claude Code.
    y: 342,
    logos: ['/static/images/integrations/opentelemetry.svg', '/static/images/agents/claude.svg'],
  },
  {
    via: 'source',
    y: 374,
    logos: [
      '/static/images/datasources/clickhouse.svg',
      '/static/images/datasources/tempo.svg',
      '/static/images/datasources/prometheus.svg',
    ],
  },
]
const laneY = (via: Via) => LANES.find((l) => l.via === via)!.y

const EN = numbers('en')
const ZH = numbers('zh')
type Bill = { before: number; after: number }
const pct = (b: Bill) => Math.round((1 - b.after / b.before) * 100)

/**
 * The scene's words: the pipes' plates, the logs (in PAIRS order), what each
 * critter says when clicked, and their conversation (TALK order).
 */
const COPY = messages({
  en: {
    play: 'PLAY',
    playLabel: 'Play the OpenLIT river game',
    lanes: { gateway: 'GATEWAY', sdk: 'OTEL', source: 'DATA' } as Record<Via, string>,
    pairs: [
      { before: 'gpt-4o', after: 'cache hit', figure: EN.usd(0, 4) },
      { before: 'claude-sonnet', after: 'cheaper model', figure: '−75%' },
      { before: 'gpt-4o', after: 'value', figure: EN.usdSigned(2.4, 2) },
      { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
      { before: `${EN.compact(8000)}-token prompt`, after: 'improvement', figure: 'prompt −66%' },
    ],
    say: {
      bot: ['Ugh. Another invoice.', `Who called gpt-4o ${EN.int(9000)} times?`],
      laptop: ['No traces. No clue.', 'Is any of this worth it?'],
      flag: ['Budget held!', 'Woohoo!'],
      otter: ['We run on OpenLIT.', 'Same answers, less spend!'],
    } as Partial<Record<SpriteName, string[]>>,
    talk: [
      (b: Bill) => `Our AI bill is ${EN.usd(b.before, 2)}?!`,
      (b: Bill) => `Woohoo! Ours: ${EN.usd(b.after, 2)}`,
      () => 'Which agent spent all that?',
      (b: Bill) => `Saved ${pct(b)}%. ROI ${EN.dec(b.before / b.after, 1)}x!`,
      () => 'No idea which calls are worth it.',
      () => 'OpenLIT found a cheaper model!',
      () => `${EN.compact(8000)}-token prompt. Again.`,
      () => 'Same answers. Way less spend!',
    ],
  },
  zh: {
    play: '开始',
    playLabel: '玩 OpenLIT 河流小游戏',
    lanes: { gateway: '网关', sdk: 'SDK', source: '数据源' },
    pairs: [
      { before: 'gpt-4o', after: '缓存命中', figure: ZH.usd(0, 4) },
      { before: 'claude-sonnet', after: '换便宜模型', figure: '−75%' },
      { before: 'gpt-4o', after: '价值', figure: ZH.usdSigned(2.4, 2) },
      { before: 'gemini-pro', after: 'ROI', figure: '4.1×' },
      { before: `${ZH.compact(8000)} token 提示词`, after: '优化', figure: '提示词 −66%' },
    ],
    say: {
      bot: ['唉，又来一张账单。', `谁把 gpt-4o 调了 ${ZH.int(9000)} 次？`],
      laptop: ['没有链路，毫无头绪。', '这些钱花得值吗？'],
      flag: ['预算守住了！', '耶！'],
      otter: ['我们用 OpenLIT。', '答案不变，花得更少！'],
    },
    talk: [
      (b: Bill) => `我们的 AI 账单 ${ZH.usd(b.before, 2)}？！`,
      (b: Bill) => `耶！我们的：${ZH.usd(b.after, 2)}`,
      () => '钱都是哪个智能体花的？',
      (b: Bill) => `省了 ${pct(b)}%，ROI ${ZH.dec(b.before / b.after, 1)}x！`,
      () => '不知道哪些调用值得。',
      () => 'OpenLIT 找到更便宜的模型了！',
      () => `又是 ${ZH.compact(8000)} token 的提示词。`,
      () => '答案一样，花费大减！',
    ],
  },
})

// What comes out of OpenLIT: not the call again, but what it found the call
// was worth: its value, its ROI, a cheaper model, a cache hit, an improvement.
const PAIRS: Omit<Pair, 'before' | 'after' | 'figure'>[] = [
  {
    via: 'gateway',
    beforeCost: 0.0046,
    afterCost: 0,
  },
  {
    via: 'sdk',
    beforeCost: 0.0028,
    afterCost: 0.0007,
  },
  {
    via: 'source',
    beforeCost: 0.0091,
    afterCost: 0.0009,
  },
  {
    via: 'gateway',
    beforeCost: 0.0035,
    afterCost: 0.0006,
  },
  {
    via: 'sdk',
    beforeCost: 0.012,
    afterCost: 0.0041,
  },
]

/** The logs, with their words in a language. */
const pairsIn = (locale: Locale): Pair[] =>
  PAIRS.map((p, i) => ({ ...p, ...COPY[locale].pairs[i] }))

const BIG = 250
const SMALL = 196

// Deterministic "random" so server and client agree.
function rand(seed: number) {
  const x = Math.sin(seed * 999) * 10000
  return x - Math.floor(x)
}

/** Light mode's sun, where the moon sits at night: a pixel disc with rays. */
function Sun() {
  const r = 26
  const rows: React.JSX.Element[] = []
  for (let dy = -r; dy < r; dy += 4) {
    const half = Math.floor(Math.sqrt(r * r - (dy + 2) * (dy + 2)) / 4) * 4
    rows.push(
      <rect key={dy} x={1240 - half} y={76 + dy} width={half * 2} height={4} fill="#ffc93c" />
    )
  }
  const rays = [
    [1238, 30, 4, 12],
    [1238, 110, 4, 12],
    [1194, 74, 12, 4],
    [1274, 74, 12, 4],
    [1206, 42, 8, 8],
    [1266, 42, 8, 8],
    [1206, 102, 8, 8],
    [1266, 102, 8, 8],
  ]
  return (
    <g shapeRendering="crispEdges" className="rv-day">
      {rays.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill="#ffb020" />
      ))}
      {rows}
      <rect x={1226} y={60} width={12} height={8} fill="#ffe089" />
    </g>
  )
}

function Moon() {
  const r = 28
  const rows: React.JSX.Element[] = []
  for (let dy = -r; dy < r; dy += 4) {
    const half = Math.floor(Math.sqrt(r * r - (dy + 2) * (dy + 2)) / 4) * 4
    rows.push(
      <rect key={dy} x={1240 - half} y={76 + dy} width={half * 2} height={4} fill="#efe6cf" />
    )
  }
  return (
    <g shapeRendering="crispEdges" opacity={0.9} className="rv-night">
      {rows}
      <rect x={1228} y={64} width={8} height={8} fill="#d9cdb0" />
      <rect x={1248} y={84} width={12} height={8} fill="#d9cdb0" />
      <rect x={1232} y={92} width={4} height={4} fill="#d9cdb0" />
    </g>
  )
}

/** One look of a log: the wood, its model and cost. */
function LogBody({
  w,
  label,
  cost,
  figure,
  cheap,
}: {
  w: number
  label: string
  cost: number
  /** Shown instead of the cost. */
  figure?: string
  cheap: boolean
}) {
  return (
    <g shapeRendering="crispEdges">
      <rect x={-4} y={22} width={w + 8} height={4} fill="#06111a" opacity={0.9} />
      <rect x={0} y={-8} width={w} height={28} fill={cheap ? '#6b4423' : '#5f3519'} />
      <rect x={0} y={-8} width={w} height={6} fill={cheap ? '#9a6a3c' : '#8a5530'} />
      <rect x={0} y={-8} width={12} height={28} fill="#ecd7b4" />
      <rect x={4} y={-2} width={4} height={14} fill="#8a5530" />
      <rect x={w - 4} y={-8} width={4} height={28} fill="#120c08" />
      <text
        x={22}
        y={11}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize={13}
        fill="#ecd7b4"
      >
        {label}
        <tspan fill={cheap ? '#c6f24e' : '#ff8a4c'} dx={10}>
          {figure ?? EN.usd(cost, 4)}
        </tspan>
      </text>
    </g>
  )
}

type Floating = {
  key: string
  pair: Pair
  y: number
  rider: boolean
  cls: string
  motion: React.CSSProperties
  onEnd?: () => void
}

/** A log in one of its parts: the expensive look, the cheap one, or its rider. */
function FloatingLog({ f, part }: { f: Floating; part: 'before' | 'after' | 'rider' }) {
  return (
    <g transform={`translate(0,${f.y})`}>
      <g
        className={f.cls}
        style={f.motion}
        onAnimationEnd={
          part === 'rider' && f.onEnd
            ? (e) => {
                if (e.target === e.currentTarget) f.onEnd?.()
              }
            : undefined
        }
      >
        <g className="rv-bob">
          {part === 'before' && (
            <LogBody w={BIG} label={f.pair.before} cost={f.pair.beforeCost} cheap={false} />
          )}
          {part === 'after' && (
            <g transform={`translate(${(BIG - SMALL) / 2},0)`}>
              <LogBody
                w={SMALL}
                label={f.pair.after}
                cost={f.pair.afterCost}
                figure={f.pair.figure}
                cheap
              />
            </g>
          )}
          {part === 'rider' && f.rider && <SpriteG name="bot" x={BIG / 2} y={-8} px={4} />}
        </g>
      </g>
    </g>
  )
}

/** OpenLIT across the river: a lock house that measures every call's cost and value, the animated mark on top. */
function Gate({ sign }: { sign: string }) {
  const x0 = GX - 70
  const w = 140
  return (
    <g shapeRendering="crispEdges" pointerEvents="none">
      <rect x={x0} y={206} width={w} height={H - 206} fill="var(--sc-body)" />
      <rect x={x0} y={206} width={6} height={H - 206} fill="var(--sc-face)" />
      <rect x={x0 + w - 6} y={206} width={6} height={H - 206} fill="var(--sc-edge)" />
      {/* The way through: dark, with an orange glow where calls get cheaper. */}
      <rect x={x0 + 18} y={WATER - 6} width={w - 36} height={H - WATER + 6} fill="var(--sc-deep)" />
      <rect x={x0 + 18} y={WATER - 6} width={w - 36} height={4} fill="#fa7904" opacity={0.55} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={x0 + 26 + i * 18}
          y={WATER + 2}
          width={3}
          height={H - WATER}
          fill="#fa7904"
          opacity={0.14}
        />
      ))}
      {/* Roof and sign. */}
      <rect x={x0 - 12} y={192} width={w + 24} height={16} fill="var(--sc-face)" />
      <rect x={x0 - 12} y={192} width={w + 24} height={4} fill="var(--sc-edge)" />
      <rect x={x0 + 22} y={226} width={w - 44} height={22} fill="var(--sc-deep)" />
      <text
        x={GX}
        y={241}
        textAnchor="middle"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize={11}
        fill="#f6f2ea"
        letterSpacing={2}
      >
        {sign}
      </text>
      <rect x={x0 + 10} y={260} width={10} height={10} fill="#c6f24e" opacity={0.8} />
      <rect x={x0 + w - 20} y={260} width={10} height={10} fill="#c6f24e" opacity={0.8} />
      <image
        href="/static/images/openlit-logo-animated.svg"
        x={GX - 32}
        y={128}
        width={64}
        height={64}
      />
    </g>
  )
}

/** Where calls come in: three pipes out of the left bank, one per way in. */
function Inflows({ locale }: { locale: Locale }) {
  return (
    <g shapeRendering="crispEdges" pointerEvents="none">
      {LANES.map((l) => (
        <g key={l.via}>
          <rect x={276} y={l.y - 4} width={40} height={20} fill="var(--sc-face)" />
          <rect x={276} y={l.y - 4} width={40} height={4} fill="var(--sc-edge)" />
          <rect x={312} y={l.y - 6} width={8} height={24} fill="var(--sc-edge)" />
          {/* A plate on the bank: the logos, then what the pipe is. */}
          <rect x={98} y={l.y - 10} width={172} height={32} fill="var(--sc-deep)" />
          <rect x={98} y={l.y - 10} width={172} height={2} fill="var(--sc-face)" />
          {l.logos.map((href, i) => (
            <image key={href} href={href} x={104 + i * 26} y={l.y - 5} width={22} height={22} />
          ))}
          <text
            x={264}
            y={l.y + 10}
            textAnchor="end"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize={12}
            letterSpacing={1}
            fill="#d8d2c8"
          >
            {COPY[locale].lanes[l.via]}
          </text>
        </g>
      ))}
    </g>
  )
}

function Bank({ x0, x1, top }: { x0: number; x1: number; top: number }) {
  const tufts: React.JSX.Element[] = []
  for (let x = x0 + 12; x < x1 - 12; x += 24) {
    if (rand(x) > 0.55)
      tufts.push(<rect key={x} x={x} y={top - 6} width={6} height={6} fill="#6f8f1f" />)
  }
  return (
    <g shapeRendering="crispEdges" pointerEvents="none">
      <rect x={x0} y={top} width={x1 - x0} height={H - top} style={{ fill: 'var(--rv-soil)' }} />
      <rect x={x0} y={top} width={x1 - x0} height={8} fill="#6f8f1f" />
      <rect x={x0} y={top} width={x1 - x0} height={3} fill="#a8cf3a" />
      <rect x={x0} y={top + 8} width={x1 - x0} height={6} style={{ fill: 'var(--rv-soil-2)' }} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={Math.round(x0 + 20 + rand(x0 + i) * (x1 - x0 - 60))}
          y={top + 34 + i * 24}
          width={12}
          height={8}
          style={{ fill: 'var(--rv-soil-2)' }}
        />
      ))}
      {tufts}
    </g>
  )
}

type Tone = 'gripe' | 'cheer'
// Every bubble wears the OpenLIT logo's gradient: light orange on top, deep at the bottom.
const LOGO = { top: '#ff9d2e', mid: '#fa7904', low: '#f4500f' }
const TONE = {
  gripe: { edge: LOGO.mid, ink: '#ffd2bd' },
  cheer: { edge: LOGO.mid, ink: '#ffe6c2' },
}
const TYPE_MS = 28

function Bubble({
  x,
  y,
  text,
  tone,
  k = 1,
  minX = VX,
  maxX = VX + VW,
}: {
  x: number
  y: number
  text: string
  tone: Tone
  /** Drawn k times bigger (phones), about the tail's tip. */
  k?: number
  minX?: number
  maxX?: number
}) {
  const line = text.toUpperCase()
  // Reduced motion: the whole line at once, no typing.
  const reduce = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false)
  const [typed, setShown] = useState(0)
  const shown = reduce ? line.length : typed
  // The timer stops once the line is out, instead of ticking for nothing.
  const typedAll = typed >= line.length
  useEffect(() => {
    if (reduce || typedAll) return
    const id = window.setInterval(() => setShown((n) => (n >= line.length ? n : n + 1)), TYPE_MS)
    return () => window.clearInterval(id)
  }, [line, reduce, typedAll])
  const { edge, ink } = TONE[tone]
  // Wide (CJK) characters take about one and a half of the monospace cells.
  const w = Math.round(
    [...line].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e7f ? 14.5 : 9.4), 0) + 40
  )
  const h = 36
  const lo = x + (minX - x) / k
  const hi = x + (maxX - x) / k
  const left = Math.round(Math.max(lo + 8, Math.min(hi - w - 12, x - w / 2)))
  const top = Math.round(y - h - 14)
  const tx = Math.round(x)
  const done = shown >= line.length
  return (
    <g transform={k === 1 ? undefined : `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <g className="rv-pop sc-screen" shapeRendering="crispEdges" pointerEvents="none">
        {/* Shadow, then the box with its corners cut. */}
        <rect x={left + 5} y={top + 5} width={w} height={h} fill="#000" opacity={0.55} />
        <rect x={left + 3} y={top + 3} width={w - 6} height={h - 6} fill="var(--sc-deep)" />
        <rect x={left + 4} y={top} width={w - 8} height={3} fill={LOGO.top} />
        <rect x={left + 4} y={top + h - 3} width={w - 8} height={3} fill={LOGO.low} />
        <rect x={left} y={top + 4} width={3} height={h / 2 - 4} fill={LOGO.top} />
        <rect x={left} y={top + h / 2} width={3} height={h / 2 - 4} fill={edge} />
        <rect x={left + w - 3} y={top + 4} width={3} height={h / 2 - 4} fill={LOGO.top} />
        <rect x={left + w - 3} y={top + h / 2} width={3} height={h / 2 - 4} fill={edge} />
        <rect x={left + 2} y={top + 2} width={3} height={3} fill={LOGO.top} />
        <rect x={left + w - 5} y={top + 2} width={3} height={3} fill={LOGO.top} />
        <rect x={left + 2} y={top + h - 5} width={3} height={3} fill={LOGO.low} />
        <rect x={left + w - 5} y={top + h - 5} width={3} height={3} fill={LOGO.low} />
        {/* Stepped tail down to the speaker. */}
        <rect x={tx - 6} y={top + h - 3} width={12} height={3} fill="var(--sc-deep)" />
        <rect x={tx - 6} y={top + h} width={3} height={4} fill={LOGO.low} />
        <rect x={tx + 3} y={top + h} width={3} height={4} fill={LOGO.low} />
        <rect x={tx - 3} y={top + h} width={6} height={4} fill="var(--sc-deep)" />
        <rect x={tx - 3} y={top + h + 4} width={6} height={4} fill={LOGO.low} />
        <text
          x={left + 16}
          y={top + 23}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize={14}
          fontWeight={600}
          letterSpacing={1}
          fill={ink}
        >
          {line.slice(0, shown)}
        </text>
        {done && (
          <g className="rv-next">
            <rect x={left + w - 14} y={top + h - 12} width={6} height={2} fill={edge} />
            <rect x={left + w - 13} y={top + h - 10} width={4} height={2} fill={edge} />
            <rect x={left + w - 12} y={top + h - 8} width={2} height={2} fill={edge} />
          </g>
        )}
      </g>
    </g>
  )
}

/** Left bank: engineers without OpenLIT, grumbling. Right bank: a team on OpenLIT, cheering. */
const CREW: {
  name: SpriteName
  x: number
  y: number
  px: number
  flip?: boolean
  tone: Tone
}[] = [
  {
    name: 'bot',
    x: 140,
    y: 270,
    px: 5,
    tone: 'gripe',
  },
  {
    name: 'laptop',
    x: 236,
    y: 270,
    px: 5,
    tone: 'gripe',
  },
  {
    name: 'flag',
    x: 1385,
    y: 270,
    px: 5,
    flip: true,
    tone: 'cheer',
  },
  {
    name: 'otter',
    x: 1468,
    y: 270,
    px: 5,
    flip: true,
    tone: 'cheer',
  },
]

function Critter({
  c,
  say,
  line,
  dx = 0,
  k = 1,
  minX,
  maxX,
}: {
  c: (typeof CREW)[number]
  /** What it says when clicked. */
  say: string[]
  line?: { text: string; n: number }
  dx?: number
  k?: number
  minX?: number
  maxX?: number
}) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!n) return
    const t = setTimeout(() => setN(0), 2200)
    return () => clearTimeout(t)
  }, [n])
  const top = c.y - (c.name === 'bot' ? 13 : 17) * c.px
  // A click wins over the conversation for a moment.
  const said =
    n > 0
      ? { text: say[(n - 1) % say.length], key: `c${n}` }
      : line
        ? { text: line.text, key: `l${line.n}` }
        : null
  return (
    <g>
      <g
        key={n}
        className={n ? 'rv-hop' : undefined}
        style={{ cursor: 'pointer' }}
        onClick={() => setN((v) => v + 1)}
      >
        <SpriteG name={c.name} x={c.x + dx} y={c.y} px={c.px} flip={c.flip} />
      </g>
      {said && (
        <Bubble
          key={said.key}
          x={c.x + dx}
          y={top - 4}
          text={said.text}
          tone={c.tone}
          k={k}
          minX={minX}
          maxX={maxX}
        />
      )}
    </g>
  )
}

/**
 * The critters' conversation: who speaks next and what, from the bills as
 * they stand. The figures the stat tiles used to show, said aloud.
 */
// Who speaks each line of COPY's talk.
const TALK: SpriteName[] = ['bot', 'flag', 'laptop', 'otter', 'bot', 'flag', 'laptop', 'otter']
const TALK_MS = 2600

type Sent = { id: number; pair: Pair; from: number; y: number }

const START_X = [380, 560, 980, 1180, 640]

/** The scene's still parts behind the water's top: drawn once. */
const Backdrop = memo(function Backdrop({ sky }: { sky: boolean }) {
  return (
    <g shapeRendering="crispEdges" pointerEvents="none">
      {sky ? <Moon /> : null}
      {sky ? <Sun /> : null}
      {FAR.map((p) => (
        <g key={p.cx}>
          <path d={peak(p.cx, p.n, WATER, 24, 12)} style={{ fill: 'var(--rv-far)' }} />
          <path
            d={peak(p.cx, 2, WATER - (p.n - 2) * 12, 24, 12)}
            style={{ fill: 'var(--rv-far-top)' }}
          />
        </g>
      ))}
      {NEAR.map((p) => (
        <path key={p.cx} d={peak(p.cx, p.n, WATER, 40, 10)} style={{ fill: 'var(--rv-near)' }} />
      ))}
    </g>
  )
})

/** The banks, the pipes and OpenLIT's gate, in front of the logs: drawn once. */
const Foreground = memo(function Foreground({
  pull,
  locale,
  sign,
}: {
  pull: number
  locale: Locale
  sign: string
}) {
  return (
    <>
      <Gate sign={sign} />
      <g transform={pull ? `translate(${pull} 0)` : undefined}>
        <Bank x0={-400} x1={310} top={270} />
        <Inflows locale={locale} />
      </g>
      <g transform={pull ? `translate(${-pull} 0)` : undefined}>
        <Bank x0={1300} x1={W + 400} top={270} />
      </g>
    </>
  )
})

/** Phones: a narrower window on the river, the banks pulled in to its edges, the words drawn bigger. */
const NARROW = { vx: NARROW_VX, vw: NARROW_VW, pull: 300, k: 1.5 }

export default function RiverScene({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  const pairs = useMemo(() => pairsIn(locale), [locale])
  const svgRef = useRef<SVGSVGElement>(null)
  // Fill the box: wider than the drawing, crop the sky (slice); taller, show it
  // all standing on the bottom, more night above (meet). Phones crop the sides
  // instead: a whole river would be too small to read.
  const [fit, setFit] = useState<'slice' | 'meet'>('slice')
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = svgRef.current?.parentElement
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      setNarrow(width < 640)
      setFit(width >= 640 && width / Math.max(1, height) >= VW / H ? 'slice' : 'meet')
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const [sent, setSent] = useState<Sent[]>([])
  const [bill, setBill] = useState({ before: 1284.2, after: 398.6 })
  const [turn, setTurn] = useState(0)
  const [splash, setSplash] = useState<{ id: number; x: number; y: number } | null>(null)
  const idRef = useRef(0)
  const boxRef = useRef<HTMLDivElement>(null)
  const gateRef = useRef<HTMLButtonElement>(null)
  const [near, setNear] = useState(false)
  const [playing, setPlaying] = useState(false)
  // The scene stays until the game's code is here; if it can't be fetched, nothing changes.
  const play = () => {
    loadGame().then(
      () => setPlaying(true),
      () => {}
    )
  }
  // The game slides the scene off to the left as its otters set out, then hides it.
  const slide = useCallback((px: number | null) => {
    const svg = svgRef.current
    if (!svg) return
    svg.style.visibility = px === null ? 'hidden' : ''
    svg.style.transform = px ? `translateX(${-px}px)` : ''
  }, [])
  const leave = useCallback(() => {
    slide(0)
    setPlaying(false)
    setNear(false)
    requestAnimationFrame(() => gateRef.current?.focus({ preventScroll: true }))
  }, [slide])

  // On screen and in a visible tab, or everything holds still: the talk and the
  // bills stop ticking, and the CSS motion pauses (.rv-paused).
  // It also starts still, and wakes once the page has loaded and the browser
  // is idle, so its loops never compete with the first paint.
  const [awake, setAwake] = useState(false)
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    let seen = true
    let ready = false
    const update = () => setAwake(ready && seen && !document.hidden)
    const wake = () => {
      const go = () => {
        ready = true
        update()
      }
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(go, { timeout: 1500 })
      } else setTimeout(go, 200)
    }
    if (document.readyState === 'complete') wake()
    else window.addEventListener('load', wake, { once: true })
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      update()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', update)
    return () => {
      io.disconnect()
      window.removeEventListener('load', wake)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // One tick: the next critter speaks, and the bills move on by a call or two.
  useEffect(() => {
    if (!awake || playing) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let i = 0
    const id = window.setInterval(() => {
      setTurn((t) => t + 1)
      if (still) return
      const p = PAIRS[i++ % PAIRS.length]
      const q = PAIRS[i++ % PAIRS.length]
      setBill((b) => ({
        before: b.before + (p.beforeCost + q.beforeCost) * SCALE,
        after: b.after + (p.afterCost + q.afterCost) * SCALE,
      }))
    }, TALK_MS)
    return () => window.clearInterval(id)
  }, [awake, playing])
  const speaking = { who: TALK[turn % TALK.length], say: t.talk[turn % TALK.length] }
  const line = { text: speaking.say(bill), n: turn }

  const drop = useCallback((id: number) => setSent((v) => v.filter((l) => l.id !== id)), [])

  const send = (e: React.PointerEvent<SVGRectElement>) => {
    const svg = svgRef.current
    const m = svg?.getScreenCTM()
    if (!svg || !m) return
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const { x, y } = pt.matrixTransform(m.inverse())
    const pair = pairs[Math.floor(Math.random() * pairs.length)]
    const id = ++idRef.current
    const ly = Math.round(Math.min(H - 28, Math.max(WATER + 10, y)) / 4) * 4
    setSent((v) => [...v.slice(-(MAX_SENT - 1)), { id, pair, from: x - BIG / 2, y: ly }])
    setBill((b) => ({
      before: b.before + pair.beforeCost * SCALE,
      after: b.after + pair.afterCost * SCALE,
    }))
    setSplash({ id, x, y: ly })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(() => drop(id), 4000)
    }
  }

  const floating: Floating[] = useMemo(
    () => [
      ...pairs.map((pair, i) => ({
        key: `p${i}`,
        pair,
        y: laneY(pair.via),
        rider: i % 2 === 0,
        cls: 'rv-log',
        motion: {
          '--x': `${START_X[i]}px`,
          animationDuration: `${DRIFT_S}s`,
          animationDelay: `${-(DRIFT_S / PAIRS.length) * i - 2}s`,
        } as React.CSSProperties,
      })),
      ...sent.map((s) => ({
        key: `s${s.id}`,
        pair: s.pair,
        y: s.y,
        rider: false,
        cls: 'rv-sent',
        motion: {
          '--from': `${s.from}px`,
          '--x': `${s.from}px`,
          animationDuration: `${Math.max(2, (W + 40 - s.from) / SPEED)}s`,
        } as React.CSSProperties,
        onEnd: () => drop(s.id),
      })),
    ],
    [sent, drop, pairs]
  )

  const logs = useMemo(
    () => (
      <g pointerEvents="none">
        <g clipPath="url(#rv-before)">
          {floating.map((f) => (
            <FloatingLog key={f.key} f={f} part="before" />
          ))}
        </g>
        <g clipPath="url(#rv-after)">
          {floating.map((f) => (
            <FloatingLog key={f.key} f={f} part="after" />
          ))}
        </g>
        {floating.map((f) => (
          <FloatingLog key={f.key} f={f} part="rider" />
        ))}
      </g>
    ),
    [floating]
  )

  const ripples: React.JSX.Element[] = []
  for (let r = 0; r < 6; r++) {
    const y = WATER + 12 + r * 17
    ripples.push(
      <line
        key={r}
        x1={0}
        x2={W}
        y1={y}
        y2={y}
        style={{ stroke: 'var(--rv-edge)', animationDuration: `${6 + r * 2}s` }}
        strokeOpacity={0.5 - r * 0.06}
        strokeWidth={3}
        strokeDasharray={`${18 + r * 6} ${102 - r * 6}`}
        className="rv-ripple"
        pointerEvents="none"
      />
    )
  }

  return (
    <div className="flex h-full flex-col gap-[clamp(0.5rem,1.5cqi,1.25rem)]">
      <div
        ref={boxRef}
        // cn() keeps the two classes apart: a template string here once lost the
        // space, which dropped sm:portrait:flex-none and never paused the river.
        className={cn(
          'aspect-1000/400 sm:portrait:aspect-1408/400 relative w-full flex-none select-none sm:aspect-auto sm:min-h-44 sm:flex-1 sm:portrait:flex-none',
          (!awake || playing) && 'rv-paused'
        )}
      >
        <svg
          ref={svgRef}
          viewBox={narrow ? `${NARROW.vx} 0 ${NARROW.vw} ${H}` : `${VX} 0 ${VW} ${H}`}
          preserveAspectRatio={`xMidYMax ${fit}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="rv-before" clipPathUnits="userSpaceOnUse">
              <rect x={-400} y={0} width={GX + 400} height={H} />
            </clipPath>
            <clipPath id="rv-after" clipPathUnits="userSpaceOnUse">
              <rect x={GX} y={0} width={W + 400} height={H} />
            </clipPath>
          </defs>

          {/* In the game the sun or moon stays put while the rest slides away. */}
          <Backdrop sky={!playing} />

          <rect
            x={0}
            y={WATER}
            width={W}
            height={H - WATER}
            style={{ cursor: 'pointer', fill: 'var(--rv-water)' }}
            onPointerDown={send}
            shapeRendering="crispEdges"
          />
          <rect
            x={0}
            y={WATER}
            width={W}
            height={4}
            style={{ fill: 'var(--rv-edge)' }}
            opacity={0.6}
            pointerEvents="none"
          />
          <rect
            x={1216}
            y={WATER + 20}
            width={48}
            height={4}
            style={{ fill: 'var(--rv-shine)' }}
            opacity={0.18}
            pointerEvents="none"
          />
          <rect
            x={1224}
            y={WATER + 36}
            width={32}
            height={4}
            style={{ fill: 'var(--rv-shine)' }}
            opacity={0.12}
            pointerEvents="none"
          />
          {ripples}

          {splash && (
            <g
              key={splash.id}
              className="rv-splash"
              pointerEvents="none"
              shapeRendering="crispEdges"
            >
              {[-24, -12, 0, 12, 24].map((dx, i) => (
                <rect
                  key={dx}
                  x={splash.x + dx - 3}
                  y={splash.y - 14 - (i % 2 ? 8 : 16)}
                  width={6}
                  height={6}
                  style={{ fill: 'var(--rv-splash)' }}
                />
              ))}
            </g>
          )}

          {logs}

          <Foreground
            pull={narrow ? NARROW.pull : 0}
            locale={locale}
            sign={near ? t.play : 'OPENLIT'}
          />

          {/* The right bank's otters are the game's once it starts. */}
          {CREW.filter((c) => !playing || c.tone === 'gripe').map((c) => (
            <Critter
              key={c.name}
              c={c}
              say={t.say[c.name] ?? []}
              line={!playing && c.name === speaking.who ? line : undefined}
              dx={narrow ? (c.tone === 'gripe' ? NARROW.pull : -NARROW.pull) : 0}
              k={narrow ? NARROW.k : 1}
              minX={narrow ? NARROW.vx : VX}
              maxX={narrow ? NARROW.vx + NARROW.vw : VX + VW}
            />
          ))}
        </svg>
        {playing ? (
          <RiverGame locale={locale} onExit={leave} onSlide={slide} />
        ) : (
          // Over the drawn gate: the drawing is always as wide as its box and
          // stands on its bottom, so a share of the width places it.
          <ButtonBase
            ref={gateRef}
            aria-label={t.playLabel}
            onClick={play}
            onPointerEnter={() => {
              setNear(true)
              preloadGame()
            }}
            onPointerLeave={() => setNear(false)}
            onFocus={() => {
              setNear(true)
              preloadGame()
            }}
            onBlur={() => setNear(false)}
            className="aspect-164/272 focus-visible:ring-3 absolute bottom-0 left-1/2 max-h-full -translate-x-1/2 cursor-pointer rounded-sm outline-none focus-visible:ring-[#fa7904]"
            style={{ width: `${(164 / (narrow ? NARROW_VW : VW)) * 100}%` }}
          />
        )}
      </div>
    </div>
  )
}

/** A pixel kite on a wavy tail, for the day sky. */
function Kite({ body, light }: { body: string; light: string }) {
  const rows = [
    [3, 1],
    [2, 3],
    [1, 5],
    [0, 7],
    [1, 5],
    [2, 3],
    [3, 1],
  ]
  return (
    <svg viewBox="0 0 28 84" width={28} height={84} shapeRendering="crispEdges">
      {rows.map(([x, w], y) => (
        <g key={y}>
          <rect x={x * 4} y={y * 4} width={Math.min(w, 4 - x) * 4} height={4} fill={body} />
          {w > 4 - x ? (
            <rect x={16} y={y * 4} width={(w - (4 - x)) * 4} height={4} fill={light} />
          ) : null}
        </g>
      ))}
      <rect x={13} y={0} width={2} height={28} fill="#3a2a1a" opacity={0.5} />
      <rect x={0} y={13} width={28} height={2} fill="#3a2a1a" opacity={0.5} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={i % 2 ? 16 : 12} y={30 + i * 8} width={2} height={8} fill="#6b6b6b" />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={i % 2 ? 14 : 10} y={38 + i * 16} width={6} height={4} fill={body} />
      ))}
    </svg>
  )
}

/** A pixel cloud: the page's white, outlined in sky blue. */
function Cloud({ w }: { w: number }) {
  const d = `M0 24V16H${w * 0.15}V8H${w * 0.3}V0H${w * 0.6}V8H${w * 0.75}V16H${w}V24Z`
  return (
    <svg viewBox={`-1 -1 ${w + 2} 26`} width={w + 2} height={26} shapeRendering="crispEdges">
      <path d={d} fill="var(--fp-bg)" stroke="var(--rv-water)" strokeWidth={2} />
    </svg>
  )
}

/**
 * The hero's sky, from the onboarding pill down. At night: stars in a tiled
 * pattern (so they stay square) and a few that twinkle. By day: white, with
 * drifting clouds outlined in sky blue and a kite. Each set shows in its theme.
 */
export function NightSky() {
  const stars = Array.from({ length: 14 }, (_, i) => ({
    x: Math.floor(rand(i + 7) * 420),
    y: Math.floor(rand(i + 77) * 300),
    s: rand(i + 177) > 0.85 ? 4 : 2,
    o: 0.12 + rand(i + 277) * 0.22,
  }))
  const glow = Array.from({ length: 5 }, (_, i) => ({
    left: `${Math.round(rand(i + 501) * 96 + 2)}%`,
    top: `${Math.round(rand(i + 601) * 70 + 2)}%`,
    delay: `${(rand(i + 701) * -4).toFixed(2)}s`,
    big: rand(i + 801) > 0.6,
  }))
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="rv-night absolute inset-0">
        <svg className="absolute inset-0 h-full w-full">
          <defs>
            <pattern id="rv-sky" width={420} height={300} patternUnits="userSpaceOnUse">
              {stars.map((s, i) => (
                <rect
                  key={i}
                  x={s.x}
                  y={s.y}
                  width={s.s}
                  height={s.s}
                  fill="#f6f2ea"
                  opacity={s.o}
                />
              ))}
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#rv-sky)" shapeRendering="crispEdges" />
        </svg>
        {glow.map((g, i) => (
          <span
            key={i}
            className={g.big ? 'rv-glow rv-glow-big' : 'rv-glow'}
            style={{ left: g.left, top: g.top, animationDelay: g.delay }}
          />
        ))}
      </div>
      <div className="rv-day absolute inset-0 overflow-hidden">
        <span
          className="rv-cloud absolute left-[6%] top-[14%] hidden sm:block"
          style={{ animationDelay: '-8s' }}
        >
          <Cloud w={96} />
        </span>
        <span className="rv-cloud absolute left-[80%] top-[30%] hidden sm:block">
          <Cloud w={120} />
        </span>
        <span className="rv-kite absolute left-[12%] top-[38%] hidden sm:block">
          <Kite body="#fa7904" light="#ffb15c" />
        </span>
      </div>
    </div>
  )
}
