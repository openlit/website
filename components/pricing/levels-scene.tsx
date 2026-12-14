'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import {
  Btn,
  Bubble,
  Coin,
  Gem,
  GROUND,
  Mover,
  sceneActive,
  Stage,
  T,
  useReducedMotion,
  type Tone,
} from '@/components/features/scenes/kit'
import { messages, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'

/*
 * Pricing's hero: the plans as a staircase. The otter starts at home, by its
 * own server (Self-hosted), and each tap hops it up a level: Free, Pro, Max,
 * then the Enterprise castle, where fireworks go off; the next tap slides it
 * back home. Each level it reaches raises its flag and drops its reward.
 * Everything a phone must see sits between x 450 and 1150.
 */

const COPY = messages({
  en: {
    levels: ['Self-hosted', 'Free', 'Pro', 'Max', 'Enterprise'],
    say: [
      'Self-hosted: free on my own servers.',
      (zero: string) => `Free: ${zero} to start.`,
      'Pro: more room to grow.',
      'Max: the most headroom.',
      'Enterprise: the whole company!',
    ],
    start: 'Tap to level up!',
    next: 'Level up',
    home: 'Back home',
  },
  zh: {
    levels: ['自托管', 'Free', 'Pro', 'Max', '企业版'],
    say: [
      '自托管：在自己的服务器上免费跑。',
      (zero: string) => `Free：${zero} 起步。`,
      'Pro：更多成长空间。',
      'Max：最充足的余量。',
      '企业版：整个公司都用上！',
    ],
    start: '点一下，升一级！',
    next: '升一级',
    home: '回家',
  },
})

/** Where the otter stands on each level, and each step's look. */
const W_STEP = 140
const LEVELS = [
  { x: 510, y: GROUND, tone: '#d9d4cb', bubble: 'white' as Tone },
  { x: 640, y: 262, tone: '#c6f24e', bubble: 'lime' as Tone },
  { x: 780, y: 222, tone: '#fa7904', bubble: 'orange' as Tone },
  { x: 920, y: 182, tone: '#7c8cff', bubble: 'blue' as Tone },
  { x: 1060, y: 142, tone: '#ffd166', bubble: 'orange' as Tone },
]
const HOP_MS = 380

/** A hop from a to b as a few points on an arc. */
function hop(a: { x: number; y: number }, b: { x: number; y: number }) {
  const h = (a.y + b.y) / 2 - (Math.min(a.y, b.y) - 40)
  const pts: [number, number][] = []
  for (let i = 0; i <= 8; i++) {
    const t = i / 8
    const y = a.y + (b.y - a.y) * t - 4 * h * t * (1 - t)
    pts.push([Math.round(a.x + (b.x - a.x) * t), Math.round(y)])
  }
  return pts
}

/** The way from one level to another, hop by hop. */
function route(from: number, to: number) {
  const step = to > from ? 1 : -1
  const pts: [number, number][] = [[LEVELS[from].x, LEVELS[from].y]]
  for (let i = from; i !== to; i += step) pts.push(...hop(LEVELS[i], LEVELS[i + step]).slice(1))
  return pts
}

/** A stone step, from its top down to the ground. */
function Step({ i, flag }: { i: number; flag: boolean }) {
  const { x, y, tone } = LEVELS[i]
  const left = x - W_STEP / 2
  const h = GROUND - y
  const rows = Math.ceil(h / 20)
  return (
    <g>
      <rect x={left} y={y} width={W_STEP} height={h} fill="var(--sc-face)" />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          <rect x={left} y={y + 6 + r * 20} width={W_STEP} height={2} fill="var(--sc-body)" />
          {[0, 1, 2, 3].map((c) => (
            <rect
              key={c}
              x={left + ((r % 2 ? 18 : 36) + c * 36)}
              y={y + 8 + r * 20}
              width={2}
              height={18}
              fill="var(--sc-body)"
            />
          ))}
        </g>
      ))}
      <rect x={left} y={y} width={W_STEP} height={6} fill={tone} />
      <T x={x} y={y + 30} size={18} anchor="middle" fill={tone} opacity={flag ? 0.95 : 0.4}>
        {i === 4 ? '★' : String(i)}
      </T>
      <rect x={left} y={y + 6} width={W_STEP} height={2} fill="#000" opacity={0.35} />
      {/* The flag: down until the otter gets here. */}
      <rect x={left + 10} y={y - 52} width={4} height={52} fill="#8a8f9c" />
      <g
        className="sc-ease"
        style={{ transform: `translateY(${flag ? 0 : 34}px)`, opacity: flag ? 1 : 0.35 }}
      >
        <rect x={left + 14} y={y - 52} width={22} height={14} fill={tone} />
        <rect x={left + 14} y={y - 40} width={22} height={2} fill="#000" opacity={0.3} />
      </g>
    </g>
  )
}

/** Enterprise's castle walls, either side of the top step. */
function Castle() {
  const { x, y, tone } = LEVELS[4]
  const tower = (tx: number) => (
    <g key={tx}>
      <rect x={tx} y={y - 44} width={22} height={44} fill="var(--sc-face)" />
      {[0, 1].map((c) => (
        <rect key={c} x={tx + c * 14} y={y - 52} width={8} height={8} fill="var(--sc-face)" />
      ))}
      <rect x={tx + 8} y={y - 30} width={6} height={10} fill="var(--sc-deep)" />
      <rect x={tx} y={y - 44} width={22} height={3} fill={tone} opacity={0.6} />
    </g>
  )
  return <g>{[x - W_STEP / 2, x + W_STEP / 2 - 22].map(tower)}</g>
}

function Crown({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-10} y={-4} width={20} height={8} fill="#b7791f" />
      <rect x={-10} y={-12} width={4} height={8} fill="#ffd166" />
      <rect x={-2} y={-14} width={4} height={10} fill="#ffd166" />
      <rect x={6} y={-12} width={4} height={8} fill="#ffd166" />
      <rect x={-8} y={-4} width={16} height={4} fill="#ffd166" />
      <rect x={-2} y={-2} width={4} height={3} fill="#ff5a4c" />
    </g>
  )
}

/** What each level drops when reached, beside where the otter stands. */
function Reward({ i }: { i: number }) {
  const { x, y } = LEVELS[i]
  const rx = x + 50
  const ry = y - 10
  return (
    <g className="rv-pop">
      {i === 0 && <Coin x={rx} y={ry} />}
      {i === 1 && <Coin x={rx} y={ry - 4} s={1.5} />}
      {i === 2 && <Gem x={rx} y={ry - 4} s={1.5} fill="#fa7904" />}
      {i === 3 && (
        <>
          <Gem x={rx - 6} y={ry - 2} s={1.3} fill="#7c8cff" />
          <Gem x={rx + 10} y={ry - 22} s={1.3} fill="#3fbf8f" />
        </>
      )}
      {i === 4 && (
        <g
          transform={`translate(${rx - 4} ${ry - 4}) scale(1.6) translate(${-(rx - 4)} ${-(ry - 4)})`}
        >
          <Crown x={rx - 4} y={ry - 4} />
        </g>
      )}
    </g>
  )
}

/** Fireworks over the castle: sparks that rise and fade. */
function Fireworks() {
  const { x, y } = LEVELS[4]
  const sparks = [
    [-54, -110, '#ffd166'],
    [-20, -140, '#fa7904'],
    [26, -124, '#c6f24e'],
    [58, -100, '#7c8cff'],
    [-70, -80, '#ff5a4c'],
    [74, -150, '#ffd166'],
  ] as const
  return (
    <g>
      {sparks.map(([dx, dy, c], i) => (
        <g key={i} className="sc-rise" style={{ animationDelay: `${i * 90}ms` }}>
          <rect x={x + dx - 2} y={y + dy - 8} width={4} height={16} fill={c} />
          <rect x={x + dx - 8} y={y + dy - 2} width={16} height={4} fill={c} />
          <rect x={x + dx - 2} y={y + dy - 2} width={4} height={4} fill="#fff" />
        </g>
      ))}
    </g>
  )
}

/** Home: the otter's own server rack, lights blinking. */
function Rack() {
  const x = 440
  const y = GROUND - 72
  return (
    <g>
      <rect x={x} y={y} width={40} height={72} fill="var(--sc-body)" />
      <rect x={x} y={y} width={40} height={3} fill="#8a8f9c" />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={x + 4} y={y + 8 + r * 16} width={32} height={12} fill="var(--sc-face)" />
          <rect
            x={x + 8}
            y={y + 12 + r * 16}
            width={4}
            height={4}
            fill={r % 2 ? '#c6f24e' : '#fa7904'}
            className={r % 2 ? 'sc-blink' : undefined}
          />
          <rect x={x + 16} y={y + 13 + r * 16} width={14} height={2} fill="var(--sc-edge)" />
        </g>
      ))}
    </g>
  )
}

export default function LevelsScene({ locale, label }: { locale: Locale; label: string }) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const reduce = useReducedMotion()
  const [at, setAt] = useState(0)
  const [move, setMove] = useState<{ from: number; to: number; key: number } | null>(null)
  const [reached, setReached] = useState<number[]>([0])
  const [said, setSaid] = useState<{ i: number; key: number } | null>(null)
  const [status, setStatus] = useState('')
  const touched = useRef(0)

  const line = useCallback(
    (i: number) => {
      const s = m.say[i]
      return typeof s === 'function' ? s(n.usd(0)) : s
    },
    [m, n]
  )

  const next = useCallback(() => {
    if (move) return
    const to = at === LEVELS.length - 1 ? 0 : at + 1
    setMove({ from: at, to, key: Date.now() })
    if (to === 0) setReached([0])
  }, [at, move])

  const land = () => {
    if (!move) return
    const to = move.to
    setMove(null)
    setAt(to)
    setReached((r) => (r.includes(to) ? r : [...r, to]))
    setSaid({ i: to, key: Date.now() })
    setStatus(line(to))
  }

  // Climbs on its own while nobody is playing.
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      if (!sceneActive() || Date.now() - touched.current < 7000) return
      next()
    }, 3200)
    return () => window.clearInterval(id)
  }, [next, reduce])

  const user = () => {
    touched.current = Date.now()
    next()
  }

  const here = LEVELS[at]
  const top = at === LEVELS.length - 1
  const path = move ? route(move.from, move.to) : null

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <Btn onClick={user} disabled={!!move} tone="orange">
          {top ? m.home : m.next}
        </Btn>
      }
    >
      <Rack />
      {LEVELS.slice(1).map((_, k) => (
        <Step key={k} i={k + 1} flag={reached.includes(k + 1)} />
      ))}
      <Castle />

      {/* Each level's name in the dirt under it. */}
      {LEVELS.map((l, i) => (
        <T
          key={i}
          x={l.x}
          y={GROUND + 34}
          size={13}
          anchor="middle"
          fill={i === at ? l.tone : '#85807a'}
        >
          {m.levels[i].toUpperCase()}
        </T>
      ))}

      {reached.map((i) => (
        <Reward key={i} i={i} />
      ))}
      {top && !move && <Fireworks key={`fw${said?.key ?? 0}`} />}

      {/* Side extras: a pup watching from the far left, a lantern on the right. */}
      <SpriteG name="pup" x={330} y={GROUND} px={4} />
      <SpriteG name="lantern" x={1260} y={GROUND} px={4} flip />

      {path ? (
        <Mover
          key={move!.key}
          path={path}
          ms={HOP_MS * Math.abs(move!.to - move!.from)}
          onDone={land}
        >
          <SpriteG name="otter" x={0} y={0} px={4} />
        </Mover>
      ) : (
        <g key={`o${said?.key ?? 0}`} className={said ? 'rv-hop' : undefined}>
          <SpriteG name={top ? 'flag' : 'otter'} x={here.x} y={here.y} px={4} />
        </g>
      )}

      {!move &&
        (said ? (
          <Bubble
            key={`b${said.key}`}
            x={here.x}
            y={here.y - 78}
            text={line(said.i)}
            tone={LEVELS[said.i].bubble}
          />
        ) : (
          <Bubble x={here.x} y={here.y - 78} text={m.start} tone="lime" />
        ))}
    </Stage>
  )
}
