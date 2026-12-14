'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { Bubble, Btn, GROUND, Panel, Stage, T, useStage, useTick } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    connect: (s: string) => `Connect ${s}`,
    signals: ['TRACES', 'METRICS', 'LOGS'],
    copies: 'COPIES MADE',
    connected: 'CONNECTED',
    zero: '+0 copied',
    reading: (s: string) => `Reading ${s} in place. Nothing copied.`,
    readingStatus: (s: string, n: number) =>
      `${s} connected and read in place. ${n} of 4 stores connected. Copies made: 0.`,
    closed: (s: string, n: number) =>
      `${s} disconnected. ${n} of 4 stores connected. Copies made: 0.`,
    closedSay: (s: string) => `${s} valve closed.`,
  },
  zh: {
    connect: (s: string) => `连接 ${s}`,
    signals: ['链路', '指标', '日志'],
    copies: '复制份数',
    connected: '已连接',
    zero: '+0 份副本',
    reading: (s: string) => `就地读取 ${s}，一份都没复制。`,
    readingStatus: (s: string, n: number) => `${s} 已连接，就地读取。已连接 ${n}/4，复制份数：0。`,
    closed: (s: string, n: number) => `${s} 已断开。已连接 ${n}/4，复制份数：0。`,
    closedSay: (s: string) => `${s} 阀门已关。`,
  },
})

/*
 * Data sources: pipes and tanks. Four stores stand where they are; open a
 * valve and OpenLIT's tower reads that store in place (traces, metrics,
 * logs light up on its screens). The copies counter never moves: nothing
 * is pulled out of your stores.
 */

const TOWER = { x0: 740, x1: 860, top: 100 }
const PANELS = [150, 188, 226]
const INK = ['#fa7904', '#ffd166', '#3fbf8f']

type Store = {
  name: string
  short: string
  x: number
  top: number
  color: string
  signals: number[]
  /** The pipe, from the tank to the tower. */
  pipe: [number, number][]
  valve: [number, number]
}

const STORES: Store[] = [
  {
    name: 'ClickHouse',
    short: 'CLICKHOUSE',
    x: 510,
    top: 176,
    color: '#ffd166',
    signals: [0, 1, 2],
    pipe: [
      [510, 176],
      [510, 146],
      [TOWER.x0, 146],
    ],
    valve: [600, 146],
  },
  {
    name: 'Tempo',
    short: 'TEMPO',
    x: 620,
    top: 210,
    color: '#7c8cff',
    signals: [0],
    pipe: [
      [662, 250],
      [TOWER.x0, 250],
    ],
    valve: [700, 250],
  },
  {
    name: 'Prometheus',
    short: 'PROMETHEUS',
    x: 980,
    top: 210,
    color: '#ff5a4c',
    signals: [1],
    pipe: [
      [938, 250],
      [TOWER.x1, 250],
    ],
    valve: [900, 250],
  },
  {
    name: 'Loki',
    short: 'LOKI',
    x: 1090,
    top: 176,
    color: '#3fbf8f',
    signals: [2],
    pipe: [
      [1090, 176],
      [1090, 146],
      [TOWER.x1, 146],
    ],
    valve: [1000, 146],
  },
]

const d = (p: [number, number][]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')

function Readout({
  n,
  m,
  popKey,
  busy,
}: {
  n: number
  m: typeof COPY.en
  popKey: number
  /** A bubble is up: on phones the two share the sky, so the readout steps aside. */
  busy: boolean
}) {
  const { k } = useStage()
  const away = busy && k > 1
  return (
    <g
      transform={`translate(466 22) scale(${k}) translate(-466 -22)`}
      style={{ opacity: away ? 0 : 1, transition: 'opacity 200ms ease' }}
      aria-hidden={away || undefined}
    >
      <Panel x={466} y={22} w={176} h={64}>
        <T x={480} y={46} fill="#b0aaa0">
          {m.copies}
        </T>
        <T x={626} y={46} size={14} fill="#c6f24e" anchor="end">
          0
        </T>
        <T x={480} y={68} fill="#b0aaa0">
          {m.connected}
        </T>
        <T x={626} y={68} size={14} fill="#f6f2ea" anchor="end">
          {n}/4
        </T>
      </Panel>
      {popKey > 0 && (
        <g key={popKey} className="sc-rise">
          <T x={626} y={20} size={12} fill="#c6f24e" anchor="end">
            {m.zero}
          </T>
        </g>
      )}
    </g>
  )
}

function Tank({ s, open }: { s: Store; open: boolean }) {
  const w = 84
  const x0 = s.x - w / 2
  const h = GROUND - s.top
  return (
    <g>
      <rect x={x0} y={s.top} width={w} height={h} fill="#120c08" />
      <rect x={x0 + 3} y={s.top + 3} width={w - 6} height={h - 3} fill="var(--sc-body)" />
      <rect x={x0 + 3} y={s.top + 3} width={w - 6} height={8} fill={s.color} />
      {[0.4, 0.75].map((f) => (
        <rect
          key={f}
          x={x0}
          y={s.top + Math.round(h * f)}
          width={w}
          height={4}
          fill="var(--sc-edge)"
        />
      ))}
      {/* The gauge: full, and it stays full. */}
      <rect x={x0 + 10} y={s.top + 18} width={8} height={h - 26} fill="var(--sc-deep)" />
      <rect
        x={x0 + 10}
        y={s.top + 26}
        width={8}
        height={h - 34}
        fill={s.color}
        opacity={open ? 1 : 0.5}
      />
      <T x={s.x + 6} y={s.top + 32} size={10} fill={s.color} anchor="middle">
        {s.short}
      </T>
    </g>
  )
}

function Valve({ s, open, onClick }: { s: Store; open: boolean; onClick: () => void }) {
  const [x, y] = s.valve
  const c = open ? '#3fbf8f' : '#ff5a4c'
  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }} pointerEvents="all">
      <rect x={x - 6} y={y - 8} width={12} height={16} fill="var(--sc-edge)" />
      <rect x={x - 2} y={y - 18} width={4} height={10} fill="#8a8f9c" />
      {/* Handle along the pipe: open. Across it: shut. */}
      {open ? (
        <rect x={x - 12} y={y - 24} width={24} height={6} fill={c} />
      ) : (
        <rect x={x - 3} y={y - 30} width={6} height={18} fill={c} />
      )}
      <rect x={x - 4} y={y - 25} width={8} height={8} fill={c} />
    </g>
  )
}

export default function DataSourcesScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const [open, setOpen] = useState([false, false, false, false])
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const [popKey, setPopKey] = useState(0)
  const next = useRef(1)
  // Ticks to sit out after a touch: about five seconds.
  const quiet = useRef(0)

  const toggle = useCallback(
    (i: number, to?: boolean) => {
      const now = to ?? !open[i]
      if (now === open[i]) return
      const v = open.map((x, j) => (j === i ? now : x))
      const n = v.filter(Boolean).length
      const s = STORES[i].name
      setOpen(v)
      setSay({ text: now ? m.reading(s) : m.closedSay(s), n: next.current++ })
      setStatus(now ? m.readingStatus(s, n) : m.closed(s, n))
      if (now) setPopKey((p) => p + 1)
    },
    [open, m]
  )

  // Keeps itself busy: open the valves one by one, then close them again.
  const auto = useRef((tick: number) => void tick)
  useEffect(() => {
    auto.current = (tick: number) => {
      const step = (tick - 1) % 8
      toggle(step % 4, step < 4)
    }
  })
  const tick = useTick(2600)
  useEffect(() => {
    if (tick === 0) return
    if (quiet.current > 0) quiet.current--
    else auto.current(tick)
  }, [tick])

  const user = (i: number) => {
    quiet.current = 2
    toggle(i)
  }
  const lit = [0, 1, 2].map((sig) => STORES.some((s, i) => open[i] && s.signals.includes(sig)))

  return (
    <Stage
      label={label}
      status={status}
      controls={STORES.map((s, i) => (
        <Btn key={s.name} onClick={() => user(i)} pressed={open[i]} tone="blue">
          {m.connect(s.name)}
        </Btn>
      ))}
    >
      {/* Off to the sides: an otter with a lantern, a flag. */}
      <SpriteG name="lantern" x={320} y={GROUND} px={4} />
      <SpriteG name="flag" x={1290} y={GROUND} px={4} flip />

      <Readout n={open.filter(Boolean).length} m={m} popKey={popKey} busy={!!say} />

      {/* Pipes: a dark pipe, and pixel dashes flowing when the valve is open. */}
      {STORES.map((s, i) => (
        <g key={s.name}>
          <path
            d={d(s.pipe)}
            stroke="#120c08"
            strokeWidth={14}
            fill="none"
            strokeLinejoin="miter"
          />
          <path
            d={d(s.pipe)}
            stroke="var(--sc-edge)"
            strokeWidth={8}
            fill="none"
            strokeLinejoin="miter"
          />
          {open[i] && (
            <path
              d={d(s.pipe)}
              stroke={s.color}
              strokeWidth={4}
              fill="none"
              strokeDasharray="8 16"
              className="rv-ripple"
              style={{ animationDuration: '3s', animationTimingFunction: 'steps(40)' }}
            />
          )}
        </g>
      ))}

      {STORES.map((s, i) => (
        <Tank key={s.name} s={s} open={open[i]} />
      ))}

      {/* OpenLIT's tower: a screen per signal. */}
      <rect
        x={TOWER.x0}
        y={TOWER.top}
        width={TOWER.x1 - TOWER.x0}
        height={GROUND - TOWER.top}
        fill="var(--sc-body)"
      />
      <rect
        x={TOWER.x0 - 8}
        y={TOWER.top - 10}
        width={TOWER.x1 - TOWER.x0 + 16}
        height={12}
        fill="#fa7904"
      />
      <rect x={TOWER.x0 + 10} y={TOWER.top + 12} width={100} height={22} fill="var(--sc-deep)" />
      <T x={800} y={TOWER.top + 28} size={12} fill="#fa7904" anchor="middle">
        OPENLIT
      </T>
      {PANELS.map((y, i) => (
        <g key={y}>
          <rect x={TOWER.x0 + 10} y={y} width={100} height={28} fill="var(--sc-deep)" />
          <rect
            x={TOWER.x0 + 10}
            y={y}
            width={100}
            height={28}
            fill={INK[i]}
            opacity={lit[i] ? 1 : 0}
            className="sc-fade"
          />
          <T x={800} y={y + 19} size={11} fill={lit[i] ? '#120c08' : '#5a5560'} anchor="middle">
            {m.signals[i]}
          </T>
        </g>
      ))}
      <rect x={TOWER.x0 + 44} y={264} width={32} height={GROUND - 264} fill="var(--sc-deep)" />

      {STORES.map((s, i) => (
        <Valve key={s.name} s={s} open={open[i]} onClick={() => user(i)} />
      ))}

      {say && <Bubble key={say.n} x={800} y={TOWER.top - 16} text={say.text} tone="blue" />}
    </Stage>
  )
}
