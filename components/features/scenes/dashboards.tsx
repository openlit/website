'use client'

import { useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, Coin, GROUND, Panel, Stage, T, useStage, sceneActive } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    filters: ['All agents', 'support-agent', 'checkout'],
    change: 'Change chart',
    spend: (days: string) => `AI SPEND · ${days.toUpperCase()}`,
    byAgent: 'SPEND BY AGENT',
    tokens: (days: string) => `TOKENS · ${days.toUpperCase()}`,
    byModel: 'SPEND BY MODEL',
    peak: (v: string) => `PEAK ${v}`,
    delta: (v: string) => `${v} VS LAST WEEK`,
    says: [
      (p: string) => `Spend is down ${p} this week.`,
      (p: string) => `Support spend is down ${p}.`,
      (p: string) => `Checkout is up ${p}. Hmm.`,
    ],
    showing: (f: string, spend: string, up: boolean, p: string) =>
      `Every screen now shows ${f}: ${spend} this week, ${up ? 'up' : 'down'} ${p}.`,
    modes: ['bars', 'rows', 'a table'],
    newChart: 'Same numbers, new chart.',
    changed: (mode: string) => `Spend by agent is now drawn as ${mode}.`,
  },
  zh: {
    filters: ['全部智能体', 'support-agent', 'checkout'],
    change: '换个图表',
    spend: (days: string) => `AI 花费 · ${days}`,
    byAgent: '按智能体看花费',
    tokens: (days: string) => `TOKEN · ${days}`,
    byModel: '按模型看花费',
    peak: (v: string) => `峰值 ${v}`,
    delta: (v: string) => `比上周 ${v}`,
    says: [
      (p: string) => `本周花费降了 ${p}。`,
      (p: string) => `客服花费降了 ${p}。`,
      (p: string) => `checkout 涨了 ${p}，留意。`,
    ],
    showing: (f: string, spend: string, up: boolean, p: string) =>
      `所有屏幕已切到 ${f}：本周 ${spend}，${up ? '涨了' : '降了'} ${p}。`,
    modes: ['柱状图', '条形图', '表格'],
    newChart: '数据没变，换了个图。',
    changed: (mode: string) => `按智能体看花费，现在是${mode}。`,
  },
})

type Copy = (typeof COPY)['en']

/*
 * Dashboards: a control room. Four screens on one wall show the same board:
 * AI spend, spend by agent, tokens over time and spend by model. One filter
 * changes every screen at once; any screen can be redrawn as another chart.
 * An otter and a pup watch from the bench.
 */

const AGENTS = ['support', 'checkout', 'search', 'triage']
const MODELS = [
  { name: 'gpt-4o', fill: '#7c8cff' },
  { name: 'claude-sonnet', fill: '#fa7904' },
  { name: 'gpt-4o-mini', fill: '#3fbf8f' },
]
const DATA = [
  {
    spend: 1284,
    delta: -4,
    agents: [512, 401, 236, 135],
    tokens: [12, 14, 13, 16, 18, 15, 17, 19, 18, 21, 20, 19, 22, 21],
    models: [46, 38, 16],
  },
  {
    spend: 512,
    delta: -12,
    agents: [512, 0, 0, 0],
    tokens: [6, 7, 6, 8, 9, 7, 8, 8, 7, 8, 7, 7, 7, 6],
    models: [20, 70, 10],
  },
  {
    spend: 401,
    delta: 18,
    agents: [0, 401, 0, 0],
    tokens: [3, 4, 4, 4, 5, 5, 5, 6, 6, 7, 7, 7, 8, 8],
    models: [62, 8, 30],
  },
]
const TOP_AGENT = 512
const TOP_TOKENS = 22
const MON = { w: 324, h: 104 }
const SPOTS = [
  { x: 472, y: 12 },
  { x: 804, y: 12 },
  { x: 472, y: 120 },
  { x: 804, y: 120 },
]
const SEAT = 272
const OTTER_X = 750
const PUP_X = 856
const EASE = 'transform 600ms cubic-bezier(0.77, 0, 0.175, 1)'

type Mode = 0 | 1 | 2

function AgentChart({
  x,
  y,
  f,
  values,
  mode,
  n,
}: {
  x: number
  y: number
  f: number
  values: number[]
  mode: Mode
  n: Numbers
}) {
  if (mode === 0) {
    const base = y + MON.h - 24
    return (
      <g>
        {values.map((v, i) => {
          const bx = x + 20 + i * 71 + 20
          return (
            <g key={AGENTS[i]}>
              <rect
                x={bx}
                y={base - 52}
                width={32}
                height={52}
                fill={i === 0 ? '#fa7904' : '#7c8cff'}
                className="sc-grow"
                style={{ transform: `scaleY(${v / TOP_AGENT})` }}
              />
              <T
                x={bx + 16}
                y={base + 14}
                size={10 * f}
                fill={v ? '#b0aaa0' : '#5a5650'}
                anchor="middle"
              >
                {AGENTS[i]}
              </T>
            </g>
          )
        })}
        <rect x={x + 14} y={base} width={MON.w - 28} height={2} fill="var(--sc-edge)" />
      </g>
    )
  }
  return (
    <g>
      {values.map((v, i) => {
        const ry = y + 40 + i * 16
        return (
          <g key={AGENTS[i]}>
            <T x={x + 16} y={ry + 10} size={10 * f} fill={v ? '#b0aaa0' : '#5a5650'}>
              {AGENTS[i]}
            </T>
            {mode === 1 ? (
              <rect
                x={x + 110}
                y={ry + 1}
                width={150}
                height={11}
                fill={i === 0 ? '#fa7904' : '#7c8cff'}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: '0% 50%',
                  transform: `scaleX(${v / TOP_AGENT})`,
                  transition: EASE,
                }}
              />
            ) : (
              <rect x={x + 110} y={ry + 12} width={MON.w - 130} height={1} fill="var(--sc-edge)" />
            )}
            <T
              x={x + MON.w - 16}
              y={ry + 10}
              size={10 * f}
              fill={v ? '#f6f2ea' : '#5a5650'}
              anchor="end"
            >
              {n.usd(v)}
            </T>
          </g>
        )
      })}
    </g>
  )
}

/** The four screens; phones draw their words bigger. */
function Screens({
  m,
  n,
  d,
  mode,
  onCycle,
}: {
  m: Copy
  n: Numbers
  d: (typeof DATA)[number]
  mode: Mode
  onCycle: () => void
}) {
  const { k } = useStage()
  const f = k > 1 ? 1.35 : 1
  const [s1, s2, s3, s4] = SPOTS
  const segs = d.models.map((share, i) => ({
    start: d.models.slice(0, i).reduce((a, b) => a + b, 0),
    share,
    ...MODELS[i],
  }))

  return (
    <>
      <Panel x={s1.x} y={s1.y} w={MON.w} h={MON.h}>
        <T x={s1.x + 14} y={s1.y + 22} size={11 * f} fill="#b0aaa0">
          {m.spend(n.days(7))}
        </T>
        <g key={d.spend} className="rv-pop">
          <T x={s1.x + 14} y={s1.y + 66} size={34 * f} weight={700}>
            {n.usd(d.spend)}
          </T>
        </g>
        <T x={s1.x + 14} y={s1.y + 90} size={12 * f} fill={d.delta < 0 ? '#c6f24e' : '#ff5a4c'}>
          {m.delta(`${d.delta > 0 ? '+' : ''}${n.pct(d.delta / 100)}`)}
        </T>
        <Coin x={s1.x + MON.w - 34} y={s1.y + 54} s={2} />
      </Panel>

      <g onClick={onCycle} style={{ cursor: 'pointer' }}>
        <Panel x={s2.x} y={s2.y} w={MON.w} h={MON.h}>
          <T x={s2.x + 14} y={s2.y + 22} size={11 * f} fill="#b0aaa0">
            {m.byAgent}
          </T>
          <g key={mode} className="rv-pop">
            <AgentChart x={s2.x} y={s2.y} f={f} values={d.agents} mode={mode} n={n} />
          </g>
        </Panel>
      </g>

      <Panel x={s3.x} y={s3.y} w={MON.w} h={MON.h}>
        <T x={s3.x + 14} y={s3.y + 22} size={11 * f} fill="#b0aaa0">
          {m.tokens(n.days(14))}
        </T>
        <T x={s3.x + MON.w - 14} y={s3.y + 22} size={11 * f} fill="#c6f24e" anchor="end">
          {m.peak(n.compact(Math.max(...d.tokens) * 1e6))}
        </T>
        {d.tokens.map((v, i) => {
          const cx = s3.x + 16 + i * 21
          const base = s3.y + MON.h - 10
          const h = Math.round((58 * v) / TOP_TOKENS)
          return (
            <g key={i}>
              <rect
                x={cx}
                y={base - 58}
                width={21}
                height={58}
                fill="#3fbf8f"
                opacity={0.25}
                className="sc-grow"
                style={{ transform: `scaleY(${v / TOP_TOKENS})` }}
              />
              <rect
                x={cx}
                y={base - 4}
                width={21}
                height={4}
                fill="#c6f24e"
                style={{ transform: `translateY(${-h}px)`, transition: EASE }}
              />
            </g>
          )
        })}
      </Panel>

      <Panel x={s4.x} y={s4.y} w={MON.w} h={MON.h}>
        <T x={s4.x + 14} y={s4.y + 22} size={11 * f} fill="#b0aaa0">
          {m.byModel}
        </T>
        <rect x={s4.x + 14} y={s4.y + 30} width={MON.w - 28} height={18} fill="var(--sc-body)" />
        {segs.map((sg) => (
          <rect
            key={sg.name}
            x={0}
            y={0}
            width={1}
            height={1}
            fill={sg.fill}
            style={{
              transform: `translate(${s4.x + 14 + ((MON.w - 28) * sg.start) / 100}px, ${s4.y + 30}px) scale(${((MON.w - 28) * sg.share) / 100}, 18)`,
              transition: EASE,
            }}
          />
        ))}
        {segs.map((sg, i) => (
          <g key={sg.name}>
            <rect x={s4.x + 14} y={s4.y + 55 + i * 15} width={8} height={8} fill={sg.fill} />
            <T x={s4.x + 30} y={s4.y + 63 + i * 15} size={10 * f} fill="#b0aaa0">
              {sg.name}
            </T>
            <T x={s4.x + MON.w - 16} y={s4.y + 63 + i * 15} size={10 * f} anchor="end">
              {n.pct(sg.share / 100)}
            </T>
          </g>
        ))}
      </Panel>
    </>
  )
}

export default function DashboardsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [filter, setFilter] = useState(0)
  const [mode, setMode] = useState<Mode>(0)
  const [say, setSay] = useState<{ who: 'otter' | 'pup'; text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const touched = useRef(0)
  const next = useRef(1)
  const d = DATA[filter]

  const pick = (i: number) => {
    const pct = n.pct(Math.abs(DATA[i].delta) / 100)
    setFilter(i)
    setSay({ who: i === 1 ? 'pup' : 'otter', text: m.says[i](pct), n: next.current++ })
    setStatus(m.showing(m.filters[i], n.usd(DATA[i].spend), DATA[i].delta > 0, pct))
  }
  const cycle = () => {
    const nm = ((mode + 1) % 3) as Mode
    setMode(nm)
    setSay({ who: 'pup', text: m.newChart, n: next.current++ })
    setStatus(m.changed(m.modes[nm]))
  }

  // Left alone, it flips through the filters and redraws a chart now and then.
  useIdle(3200, (count) => {
    if (now() - touched.current < 5000) return
    if (count % 3 === 0) cycle()
    else pick((filter + 1) % DATA.length)
  })

  const user = (fn: () => void) => {
    touched.current = now()
    fn()
  }

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          {m.filters.map((name, i) => (
            <Btn key={name} onClick={() => user(() => pick(i))} pressed={filter === i} tone="lime">
              {name}
            </Btn>
          ))}
          <Btn onClick={() => user(cycle)} tone="orange">
            {m.change}
          </Btn>
        </>
      }
    >
      {/* A server rack on the left, a plant on the right. */}
      <rect x={330} y={150} width={80} height={GROUND - 150} fill="var(--sc-body)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={338} y={160 + i * 27} width={64} height={18} fill="var(--sc-deep)" />
          <rect
            x={344}
            y={166 + i * 27}
            width={6}
            height={6}
            fill={i % 2 ? '#c6f24e' : '#fa7904'}
            className="sc-blink"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        </g>
      ))}
      <rect x={1214} y={GROUND - 30} width={36} height={30} fill="#6b4a1e" />
      <rect x={1206} y={GROUND - 62} width={20} height={32} fill="#3fbf8f" />
      <rect x={1232} y={GROUND - 78} width={20} height={48} fill="#6f8f1f" />

      {/* The wall. */}
      <rect x={460} y={2} width={680} height={232} fill="#14141b" />
      <rect x={460} y={232} width={680} height={4} fill="var(--sc-edge)" />
      <rect x={796} y={236} width={8} height={GROUND - 236} fill="#2a2230" />

      <Screens m={m} n={n} d={d} mode={mode} onCycle={() => user(cycle)} />

      {/* The bench, and who watches from it. */}
      <rect x={700} y={SEAT} width={200} height={8} fill="#6b4a1e" />
      <rect x={708} y={SEAT + 8} width={8} height={GROUND - SEAT - 8} fill="#4a3424" />
      <rect x={884} y={SEAT + 8} width={8} height={GROUND - SEAT - 8} fill="#4a3424" />
      <SpriteG name="otter" x={OTTER_X} y={SEAT} px={3} />
      <SpriteG name="pup" x={PUP_X} y={SEAT} px={3} flip />
      {say && (
        <Bubble
          key={say.n}
          x={say.who === 'otter' ? OTTER_X : PUP_X}
          y={GROUND + 2}
          text={say.text}
          tone={say.who === 'otter' ? 'lime' : 'blue'}
          below
        />
      )}
    </Stage>
  )
}

/** The time, read in handlers (the compiler can't tell them from render). */
function now() {
  return Date.now()
}

/** Calls fn every ms while the tab is visible, with a count; fn may change each render. */
function useIdle(ms: number, fn: (n: number) => void) {
  const cb = useRef(fn)
  useEffect(() => {
    cb.current = fn
  })
  useEffect(() => {
    let n = 0
    const id = window.setInterval(() => {
      if (sceneActive()) cb.current(++n)
    }, ms)
    return () => window.clearInterval(id)
  }, [ms])
}
