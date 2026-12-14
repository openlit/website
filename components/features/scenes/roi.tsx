'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import {
  Bubble,
  Btn,
  Coin,
  Gem,
  GROUND,
  Mover,
  Panel,
  sceneActive,
  Stage,
  T,
  useReducedMotion,
  useStage,
} from './kit'
import type { SceneProps } from '.'

/** Calls the latest fn every ms while the scene is on screen in a visible tab. */
function useEvery(ms: number, fn: () => void) {
  const ref = useRef(fn)
  useEffect(() => {
    ref.current = fn
  })
  useEffect(() => {
    const id = window.setInterval(() => {
      if (sceneActive()) ref.current()
    }, ms)
    return () => window.clearInterval(id)
  }, [ms])
}
const now = () => Date.now()

const ratio = (v: number, c: number) => (c ? v / c : 0)
const fmtRoi = (n: Numbers, m: Copy, r: number) => m.times(r < 10 ? n.dec(r, 1) : n.int(r))

const COPY = messages({
  en: {
    agents: ['Support agent', 'Refund agent', 'Copywriter', 'Checkout'],
    cost: 'COST',
    value: 'VALUE',
    roi: 'ROI',
    times: (r: string) => `${r}x`,
    on: (a: string, c: string, v: string) => `${a} · ${c} cost · ${v} value`,
    off: (a: string) => `${a} is off the scale.`,
    empty: 'Put an agent on the scale.',
    cheer: 'Worth it!',
    poor: 'Costs more than it earns.',
  },
  zh: {
    agents: ['客服智能体', '退款智能体', '文案写手', '结账助手'],
    cost: '成本',
    value: '价值',
    roi: 'ROI',
    times: (r: string) => `${r}倍`,
    on: (a: string, c: string, v: string) => `${a} · 成本 ${c} · 价值 ${v}`,
    off: (a: string) => `${a} 已从秤上拿下。`,
    empty: '把一个智能体放上秤吧。',
    cheer: '值了！',
    poor: '花的比赚的多。',
  },
})
type Copy = (typeof COPY)['en']

/*
 * ROI: a balance scale. Each agent you put on it drops its cost (coins) into
 * the left pan and the value of its results that held up (gems) into the
 * right. The beam tips by value against cost; one agent costs more than it
 * earns, and the otter notices.
 */

const AGENTS = [
  { cost: 34, value: 1920 },
  { cost: 21, value: 3439 },
  { cost: 88, value: 19 },
  { cost: 27, value: 2610 },
]
const coinsOf = (i: number) => Math.ceil(AGENTS[i].cost / 12)
const gemsOf = (i: number) => Math.ceil(AGENTS[i].value / 700)

const PIVOT = { x: 800, y: 160 }
const ARM = 230
const DROP = 60
const OTTER_X = 880
const SPIN = 'cubic-bezier(0.34, 1.3, 0.5, 1)'
// After toggling these in turn the scale is back where it started, and on
// the way it sits with only the Copywriter on it.
const AUTO = [2, 1, 3, 0, 1, 3, 2, 0]

/** Degrees the beam tips: positive when value (right) outweighs cost. */
function tilt(cost: number, value: number) {
  if (!cost) return 0
  return Math.max(-12, Math.min(12, Math.log10(value / cost) * 8))
}

function slot(n: number) {
  return [-54 + (n % 7) * 18, -11 - Math.floor(n / 7) * 16] as const
}

function Pan({ label, tone }: { label: string; tone: string }) {
  return (
    <>
      <path d="M-62 0 L0 -60 L62 0" stroke="#8a8f9c" strokeWidth={3} fill="none" />
      <rect x={-4} y={-64} width={8} height={8} fill="#8a8f9c" />
      <rect x={-72} y={0} width={144} height={10} fill="var(--sc-edge)" />
      <rect x={-72} y={0} width={144} height={3} fill={tone} />
      <rect x={-60} y={10} width={120} height={4} fill="var(--sc-body)" />
      <T x={0} y={32} size={12} fill={tone} anchor="middle">
        {label}
      </T>
    </>
  )
}

function Readout({ cost, value, m, n }: { cost: number; value: number; m: Copy; n: Numbers }) {
  const { k } = useStage()
  const r = ratio(value, cost)
  return (
    <g transform={`translate(800 14) scale(${k}) translate(-800 -14)`}>
      <Panel x={680} y={14} w={240} h={86}>
        <T x={696} y={38} size={13} fill="#b0aaa0">
          {m.cost}
        </T>
        <T x={904} y={38} size={14} fill="#ffd166" anchor="end">
          {n.usd(cost)}
        </T>
        <T x={696} y={58} size={13} fill="#b0aaa0">
          {m.value}
        </T>
        <T x={904} y={58} size={14} fill="#3fbf8f" anchor="end">
          {n.usd(value)}
        </T>
        <T x={696} y={86} size={18} fill="#b0aaa0">
          {m.roi}
        </T>
        <T
          x={904}
          y={86}
          size={20}
          fill={!cost ? '#85807a' : r >= 1 ? '#c6f24e' : '#ff5a4c'}
          anchor="end"
        >
          {cost ? fmtRoi(n, m, r) : '-'}
        </T>
      </Panel>
    </g>
  )
}

export default function RoiScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const reduce = useReducedMotion()
  // Agents on the scale, in the order they went on; and those whose drop has landed.
  const [order, setOrder] = useState<number[]>([0])
  const [landed, setLanded] = useState<number[]>([0])
  const [gen, setGen] = useState([0, 0, 0, 0])
  const [say, setSay] = useState<{
    text: string
    tone: 'lime' | 'orange' | 'white'
    n: number
  } | null>(null)
  const [status, setStatus] = useState('')
  const touched = useRef(0)
  const step = useRef(0)

  const cost = landed.reduce((s, i) => s + AGENTS[i].cost, 0)
  const value = landed.reduce((s, i) => s + AGENTS[i].value, 0)
  const deg = tilt(cost, value)
  const rad = (deg * Math.PI) / 180
  const left = { x: PIVOT.x - ARM * Math.cos(rad), y: PIVOT.y - ARM * Math.sin(rad) + DROP }
  const right = { x: PIVOT.x + ARM * Math.cos(rad), y: PIVOT.y + ARM * Math.sin(rad) + DROP }
  const ease = reduce ? 'none' : `transform 900ms ${SPIN}`
  const happy = cost > 0 && value > cost

  const toggle = useCallback(
    (i: number) => {
      const name = m.agents[i]
      if (order.includes(i)) {
        setOrder((o) => o.filter((x) => x !== i))
        setLanded((l) => l.filter((x) => x !== i))
        setSay({ text: m.off(name), tone: 'white', n: now() })
        setStatus(m.off(name))
        return
      }
      setOrder((o) => [...o, i])
      setGen((g) => g.map((v, j) => (j === i ? v + 1 : v)))
      const text = m.on(name, n.usd(AGENTS[i].cost), n.usd(AGENTS[i].value))
      setSay({ text, tone: AGENTS[i].value > AGENTS[i].cost ? 'lime' : 'orange', n: now() })
      setStatus(text)
    },
    [order, m, n]
  )

  const land = useCallback((i: number) => {
    setLanded((l) => (l.includes(i) ? l : [...l, i]))
  }, [])

  // Once it's settled, the otter has its say about the total.
  useEffect(() => {
    if (!landed.length) return
    const id = window.setTimeout(() => {
      const c = landed.reduce((s, i) => s + AGENTS[i].cost, 0)
      const v = landed.reduce((s, i) => s + AGENTS[i].value, 0)
      if (v < c) {
        setSay({ text: m.poor, tone: 'orange', n: now() })
        setStatus(`${m.poor} ${m.roi} ${fmtRoi(n, m, ratio(v, c))}`)
      }
    }, 1400)
    return () => window.clearTimeout(id)
  }, [landed, m, n])

  useEvery(2600, () => {
    if (now() - touched.current < 5000) return
    toggle(AUTO[step.current++ % AUTO.length])
  })

  const user = (i: number) => {
    touched.current = now()
    toggle(i)
  }

  // Where each agent's coins and gems sit: stacked in the order they went on.
  const stacks = order.map((i, at) => {
    const before = order.slice(0, at)
    return {
      i,
      coin0: before.reduce((n, j) => n + coinsOf(j), 0),
      gem0: before.reduce((n, j) => n + gemsOf(j), 0),
      down: landed.includes(i),
    }
  })

  const items = (side: 'coin' | 'gem') =>
    stacks.flatMap((s) => {
      const n = side === 'coin' ? coinsOf(s.i) : gemsOf(s.i)
      // The side with more to drop finishes last: its last one lands the agent.
      const lastSide = coinsOf(s.i) > gemsOf(s.i) ? 'coin' : 'gem'
      const at = side === 'coin' ? s.coin0 : s.gem0
      return Array.from({ length: n }, (_, j) => {
        const [x, y] = slot(at + j)
        const body = side === 'coin' ? <Coin x={0} y={0} /> : <Gem x={0} y={0} />
        if (s.down) {
          return (
            <g key={`${side}${s.i}-${j}`} transform={`translate(${x} ${y})`}>
              {body}
            </g>
          )
        }
        return (
          <Mover
            key={`${side}${s.i}-${gen[s.i]}-${j}`}
            path={[
              [x, y - 300],
              [x, y],
            ]}
            ms={520}
            delay={j * 110}
            onDone={j === n - 1 && side === lastSide ? () => land(s.i) : undefined}
          >
            {body}
          </Mover>
        )
      })
    })

  return (
    <Stage
      label={label}
      status={status}
      controls={m.agents.map((a, i) => (
        <Btn
          key={a}
          onClick={() => user(i)}
          pressed={order.includes(i)}
          tone={AGENTS[i].value > AGENTS[i].cost ? 'lime' : 'orange'}
        >
          {a}
        </Btn>
      ))}
    >
      {/* Side extras: an otter at its laptop and a lantern. */}
      <SpriteG name="laptop" x={300} y={GROUND} px={4} />
      <SpriteG name="lantern" x={1320} y={GROUND} px={4} flip />

      {/* The post. */}
      <rect x={740} y={GROUND - 14} width={120} height={14} fill="var(--sc-edge)" />
      <rect x={740} y={GROUND - 14} width={120} height={3} fill="#fa7904" />
      <rect x={790} y={PIVOT.y} width={20} height={GROUND - 14 - PIVOT.y} fill="var(--sc-body)" />
      <rect x={790} y={PIVOT.y} width={4} height={GROUND - 14 - PIVOT.y} fill="var(--sc-edge)" />

      {/* The beam, tipping about the pivot. */}
      <g
        style={{
          transform: `rotate(${deg}deg)`,
          transformBox: 'view-box',
          transformOrigin: `${PIVOT.x}px ${PIVOT.y}px`,
          transition: ease,
        }}
      >
        <rect
          x={PIVOT.x - ARM - 6}
          y={PIVOT.y - 6}
          width={ARM * 2 + 12}
          height={12}
          fill="var(--sc-edge)"
        />
        <rect
          x={PIVOT.x - ARM - 6}
          y={PIVOT.y - 6}
          width={ARM * 2 + 12}
          height={3}
          fill="#8a8f9c"
        />
        {[-ARM, -ARM / 2, ARM / 2, ARM].map((d) => (
          <rect
            key={d}
            x={PIVOT.x + d - 3}
            y={PIVOT.y - 2}
            width={6}
            height={6}
            fill="var(--sc-deep)"
          />
        ))}
        <rect x={PIVOT.x - 3} y={PIVOT.y - 40} width={6} height={34} fill="#fa7904" />
      </g>
      <rect x={PIVOT.x - 12} y={PIVOT.y - 12} width={24} height={24} fill="#fa7904" />
      <rect x={PIVOT.x - 4} y={PIVOT.y - 4} width={8} height={8} fill="var(--sc-deep)" />

      {/* The pans hang level and follow the beam's ends. */}
      <g style={{ transform: `translate(${left.x}px, ${left.y}px)`, transition: ease }}>
        <Pan label={m.cost} tone="#ffd166" />
        {items('coin')}
      </g>
      <g style={{ transform: `translate(${right.x}px, ${right.y}px)`, transition: ease }}>
        <Pan label={m.value} tone="#3fbf8f" />
        {items('gem')}
      </g>

      <Readout cost={cost} value={value} m={m} n={n} />

      {happy ? (
        <g key={`hop${landed.length}${cost}`} className="rv-hop">
          <SpriteG name="otter" x={OTTER_X} y={GROUND} px={4} />
        </g>
      ) : (
        <SpriteG name={cost ? 'stressed' : 'otter'} x={OTTER_X + 10} y={GROUND} px={cost ? 3 : 4} />
      )}

      {say ? (
        <Bubble key={say.n} x={OTTER_X} y={GROUND - 80} text={say.text} tone={say.tone} />
      ) : (
        <Bubble x={OTTER_X} y={GROUND - 80} text={happy ? m.cheer : m.empty} tone="lime" />
      )}
    </Stage>
  )
}
