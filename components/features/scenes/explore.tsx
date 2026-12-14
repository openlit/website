'use client'

import { useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import {
  Bubble,
  Btn,
  GROUND,
  Mover,
  Panel,
  Stage,
  T,
  useReducedMotion,
  useStage,
  sceneActive,
} from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    replay: 'Replay run',
    next: 'Next step',
    prev: 'Previous step',
    title: 'TRACE · SUPPORT-AGENT RUN',
    total: 'RUN COST',
    tok: (n: string) => `${n} tok`,
    replaying: (n: number, cost: string) => `Replaying the run: ${n} steps, ${cost} in all.`,
    step: (i: number, n: number, name: string, detail: string) =>
      `Step ${i} of ${n}: ${name}, ${detail}.`,
  },
  zh: {
    replay: '重放运行',
    next: '下一步',
    prev: '上一步',
    title: '追踪 · SUPPORT-AGENT 运行',
    total: '运行花费',
    tok: (n: string) => `${n} token`,
    replaying: (n: number, cost: string) => `正在重放：共 ${n} 步，花费 ${cost}。`,
    step: (i: number, n: number, name: string, detail: string) =>
      `第 ${i}/${n} 步：${name}，${detail}。`,
  },
})
type Copy = (typeof COPY)['en']

/*
 * Explore: a trace waterfall, read by lantern. One agent run, drawn as its
 * steps: the agent on top, its model calls, a tool call and the retrieval
 * inside it, each as wide as it took. Replay it in time order, or step
 * through it: the otter walks under each step and says what it cost.
 */

type Kind = 'agent' | 'model' | 'tool' | 'retrieval'
const COLOR: Record<Kind, string> = {
  agent: '#fa7904',
  model: '#7c8cff',
  tool: '#ffd166',
  retrieval: '#3fbf8f',
}
const SPANS: {
  name: string
  kind: Kind
  depth: number
  start: number
  dur: number
  tok: number
  cost: number
}[] = [
  { name: 'invoke_agent support', kind: 'agent', depth: 0, start: 0, dur: 4000, tok: 0, cost: 0 },
  {
    name: 'chat claude-sonnet',
    kind: 'model',
    depth: 1,
    start: 50,
    dur: 1050,
    tok: 3400,
    cost: 0.021,
  },
  { name: 'tool kb_search', kind: 'tool', depth: 1, start: 1150, dur: 1150, tok: 0, cost: 0 },
  {
    name: 'retrieve kb-docs',
    kind: 'retrieval',
    depth: 2,
    start: 1250,
    dur: 950,
    tok: 1200,
    cost: 0.001,
  },
  {
    name: 'chat claude-sonnet',
    kind: 'model',
    depth: 1,
    start: 2350,
    dur: 1250,
    tok: 4100,
    cost: 0.026,
  },
  {
    name: 'chat gpt-4o-mini',
    kind: 'model',
    depth: 1,
    start: 3650,
    dur: 300,
    tok: 2000,
    cost: 0.001,
  },
]
/** The run's cost is what its steps cost. */
const TOTAL = SPANS.reduce((a, s) => a + s.cost, 0)
const RUN_MS = SPANS[0].dur

const BOX = { x: 470, y: 12, w: 660, h: 168 }
const BARS = { x0: 680, x1: 1110 }
const ROW0 = 54
const ROW = 20
const PLAY = 0.8 // a replay runs at 0.8 of real time
const px = (ms: number) => BARS.x0 + ((BARS.x1 - BARS.x0) * ms) / RUN_MS

function detail(i: number, m: Copy, n: Numbers) {
  const s = SPANS[i]
  const cost = s.kind === 'agent' ? TOTAL : s.cost
  const mid = s.tok ? m.tok(n.compact(s.tok)) : n.sec(Math.round(s.dur / 100) / 10)
  return `${mid} · ${n.usd(cost, 3)}`
}

function Total({ m, n }: { m: Copy; n: Numbers }) {
  const { k } = useStage()
  const ax = BOX.x + BOX.w - 16
  const ay = BOX.y + 24
  return (
    <g transform={`translate(${ax} ${ay}) scale(${k}) translate(${-ax} ${-ay})`}>
      <T x={ax - 70} y={ay} size={12} fill="#b0aaa0" anchor="end">
        {m.total}
      </T>
      <T x={ax} y={ay} size={14} fill="#c6f24e" anchor="end">
        {n.usd(TOTAL, 3)}
      </T>
    </g>
  )
}

export default function ExploreScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(-1)
  const [run, setRun] = useState(0)
  const [drawn, setDrawn] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [walk, setWalk] = useState<{ from: number; to: number; n: number } | null>(null)
  const [ox, setOx] = useState(560)
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const touched = useRef(0)
  const next = useRef(1)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const replay = () => {
    setRun((r) => r + 1)
    setDrawn(false)
    setPlaying(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setDrawn(true), 30)
    setStatus(m.replaying(SPANS.length, n.usd(TOTAL, 3)))
  }

  const select = (i: number) => {
    const s = SPANS[i]
    const to = Math.round(Math.max(500, Math.min(1100, px(s.start + s.dur / 2))))
    setSel(i)
    setSay(null)
    setWalk({ from: walk ? walk.to : ox, to, n: next.current++ })
    setStatus(m.step(i + 1, SPANS.length, s.name, detail(i, m, n)))
  }
  const arrive = (to: number, i: number) => {
    setOx(to)
    setWalk(null)
    setSay({ text: `${SPANS[i].name} · ${detail(i, m, n)}`, n: next.current++ })
  }

  const step = (d: number) => select((sel + d + SPANS.length) % SPANS.length)

  // Left alone, it steps through the run and replays it now and then.
  useIdle(2600, (count) => {
    if (now() - touched.current < 5000) return
    if (count % 9 === 8) replay()
    else step(1)
  })

  const user = (fn: () => void) => {
    touched.current = now()
    fn()
  }

  const facing = walk ? walk.to < walk.from : false

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          <Btn onClick={() => user(replay)} tone="orange">
            {m.replay}
          </Btn>
          <Btn onClick={() => user(() => step(-1))} tone="blue">
            {m.prev}
          </Btn>
          <Btn onClick={() => user(() => step(1))} tone="blue">
            {m.next}
          </Btn>
        </>
      }
    >
      {/* A campfire and a signpost off to the sides. */}
      <rect x={250} y={GROUND - 8} width={40} height={8} fill="#4a3424" />
      <rect x={260} y={GROUND - 22} width={20} height={14} fill="#fa7904" className="sc-beam" />
      <rect x={266} y={GROUND - 30} width={8} height={8} fill="#ffd166" className="sc-beam" />
      <rect x={1280} y={GROUND - 70} width={6} height={70} fill="#4a3424" />
      <rect x={1250} y={GROUND - 70} width={60} height={18} fill="#6b4a1e" />

      <Panel x={BOX.x} y={BOX.y} w={BOX.w} h={BOX.h} edge="var(--sc-edge)">
        <rect x={BOX.x + 6} y={BOX.y + 6} width={BOX.w - 12} height={26} fill="var(--sc-body)" />
        <T x={BOX.x + 16} y={BOX.y + 24} size={12} fill="#7c8cff">
          {m.title}
        </T>
        <Total m={m} n={n} />
        {[0, 1000, 2000, 3000].map((t) => (
          <rect
            key={t}
            x={px(t)}
            y={ROW0 - 4}
            width={1}
            height={SPANS.length * ROW + 2}
            fill="var(--sc-body)"
          />
        ))}
        <g key={run}>
          {SPANS.map((s, i) => {
            const y = ROW0 + i * ROW
            const x = Math.round(px(s.start))
            const w = Math.max(4, Math.round(px(s.start + s.dur) - x))
            const on = sel === i
            return (
              <g
                key={i}
                onClick={() => user(() => select(i))}
                style={{ cursor: 'pointer' }}
                opacity={sel < 0 || on ? 1 : 0.6}
              >
                <rect
                  x={BOX.x + 6}
                  y={y}
                  width={BOX.w - 12}
                  height={ROW - 2}
                  fill={on ? 'var(--sc-body)' : 'var(--sc-deep)'}
                />
                <rect
                  x={BOX.x + 14 + s.depth * 14}
                  y={y + 6}
                  width={6}
                  height={6}
                  fill={COLOR[s.kind]}
                />
                <T
                  x={BOX.x + 26 + s.depth * 14}
                  y={y + 13}
                  size={11}
                  fill={on ? '#f6f2ea' : '#b0aaa0'}
                >
                  {s.name}
                </T>
                {on && <rect x={x - 2} y={y + 1} width={w + 4} height={16} fill="#f6f2ea" />}
                <rect
                  x={x}
                  y={y + 3}
                  width={w}
                  height={12}
                  fill={COLOR[s.kind]}
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: '0% 50%',
                    transform: `scaleX(${drawn ? 1 : 0})`,
                    transition:
                      reduce || !playing
                        ? 'none'
                        : `transform ${s.dur * PLAY}ms linear ${s.start * PLAY}ms`,
                  }}
                />
              </g>
            )
          })}
        </g>
        {playing && (
          <Mover
            key={run}
            path={[
              [BARS.x0, 0],
              [BARS.x1, 0],
            ]}
            ms={RUN_MS * PLAY}
            onDone={() => setPlaying(false)}
          >
            <rect x={-1} y={ROW0 - 6} width={2} height={SPANS.length * ROW + 6} fill="#f6f2ea" />
          </Mover>
        )}
      </Panel>

      {walk ? (
        <Mover
          key={walk.n}
          path={[
            [walk.from, GROUND],
            [walk.to, GROUND],
          ]}
          ms={Math.max(300, Math.abs(walk.to - walk.from) * 2.4)}
          onDone={() => arrive(walk.to, sel)}
        >
          <g className="rv-hop">
            <SpriteG name="lantern" x={0} y={0} px={4} flip={facing} />
          </g>
        </Mover>
      ) : (
        <SpriteG name="lantern" x={ox} y={GROUND} px={4} />
      )}
      {say && <Bubble key={say.n} x={ox} y={GROUND - 72} text={say.text} tone="blue" />}
    </Stage>
  )
}

/** The time, read in handlers and effects (the compiler can't tell them from render). */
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
