'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, rand, useStage, useTick } from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    drop: (v: string) => `Drop ${v} requests`,
    open: (t: string) => `Open ${t}`,
    topics: ['Refunds', 'Order status', 'Returns', 'Gift wrap'],
    dropped: (v: string) => `${v} requests dropped into the sorter.`,
    detail: (t: string, share: string, cost: string, fail: string) =>
      `${t} · ${share} · ${cost} each · ${fail} fail`,
    said: (line: string, hot: boolean) =>
      hot ? `${line}. Failures here run above average.` : `${line}.`,
    hotTag: 'HOT',
    sorter: 'SORTER',
    requests: 'REQUESTS',
    avgFail: 'AVG FAIL',
  },
  zh: {
    drop: (v: string) => `投入 ${v} 个请求`,
    open: (t: string) => `打开「${t}」`,
    topics: ['退款', '订单状态', '退货', '礼品包装'],
    dropped: (v: string) => `${v} 个请求已投入分拣机。`,
    detail: (t: string, share: string, cost: string, fail: string) =>
      `${t} · ${share} · 每次 ${cost} · 失败 ${fail}`,
    said: (line: string, hot: boolean) => (hot ? `${line}。这里的失败率高于平均。` : `${line}。`),
    hotTag: '热点',
    sorter: '分拣机',
    requests: '请求数',
    avgFail: '平均失败',
  },
})
type Copy = (typeof COPY)['en']

/*
 * Topics: a sorting machine. Requests fall from the hopper onto a belt and
 * slide into the bin for what they ask about; nobody wrote the labels first.
 * Each bin fills with its share of traffic; open one to see its share, cost
 * per request and failure rate. Returns fails more than the rest: a hot spot.
 */

const TOPICS = [
  { x: 530, color: '#fa7904', cost: 0.04, fail: 6, w: 0.31 },
  { x: 680, color: '#7c8cff', cost: 0.01, fail: 2, w: 0.42 },
  { x: 920, color: '#ffd166', cost: 0.03, fail: 14, w: 0.19 },
  { x: 1070, color: '#3fbf8f', cost: 0.02, fail: 3, w: 0.08 },
]
const HOT = 2
const BIN_W = 120
const BIN_TOP = 200
const BELT = 148
const MOUTH = { x: 800, y: 118 }

type Letter = { id: number; t: number; delay: number }

function pick(seed: number) {
  const r = rand(seed)
  let acc = 0
  for (let i = 0; i < TOPICS.length; i++) {
    acc += TOPICS[i].w
    if (r < acc) return i
  }
  return TOPICS.length - 1
}

function Readout({ total, fail, m, n }: { total: number; fail: number; m: Copy; n: Numbers }) {
  const { k } = useStage()
  return (
    <g transform={`translate(470 20) scale(${k}) translate(-470 -20)`}>
      <Panel x={470} y={20} w={170} h={58}>
        <T x={484} y={43} size={12} fill="#b0aaa0">
          {m.requests}
        </T>
        <T x={626} y={43} size={14} anchor="end">
          {n.int(total)}
        </T>
        <T x={484} y={63} size={12} fill="#b0aaa0">
          {m.avgFail}
        </T>
        <T x={626} y={63} size={14} fill="#ff5a4c" anchor="end">
          {n.pct(Math.round(fail * 10) / 1000)}
        </T>
      </Panel>
    </g>
  )
}

function Envelope({ color }: { color: string }) {
  return (
    <g>
      <rect x={-12} y={-9} width={24} height={17} fill="#120c08" />
      <rect x={-10} y={-7} width={20} height={13} fill="#f6f2ea" />
      <rect x={-10} y={-7} width={20} height={3} fill={color} />
      <rect x={-6} y={-4} width={4} height={3} fill={color} />
      <rect x={2} y={-4} width={4} height={3} fill={color} />
      <rect x={-2} y={-1} width={4} height={3} fill={color} />
    </g>
  )
}

function Hopper({ m }: { m: Copy }) {
  const rows: ReactNode[] = []
  ;[70, 58, 46, 34].forEach((half, i) => {
    rows.push(
      <rect
        key={half}
        x={MOUTH.x - half}
        y={36 + i * 16}
        width={half * 2}
        height={16}
        fill="var(--sc-body)"
      />
    )
  })
  return (
    <g>
      {rows}
      <rect x={MOUTH.x - 18} y={100} width={36} height={18} fill="var(--sc-body)" />
      <rect x={MOUTH.x - 74} y={30} width={148} height={8} fill="#fa7904" />
      <rect x={MOUTH.x - 10} y={112} width={20} height={6} fill="var(--sc-deep)" />
      <T x={MOUTH.x} y={62} size={12} fill="#fa7904" anchor="middle">
        {m.sorter}
      </T>
    </g>
  )
}

export default function TopicsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [counts, setCounts] = useState([12, 17, 8, 3])
  const [letters, setLetters] = useState<Letter[]>([])
  const [open, setOpen] = useState<{ i: number; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const next = useRef(1)
  const seed = useRef(7)
  const touched = useRef(0)
  const close = useRef(0)
  useEffect(() => () => window.clearTimeout(close.current), [])

  const total = counts.reduce((a, b) => a + b, 0)
  const avgFail = counts.reduce((a, c, i) => a + c * TOPICS[i].fail, 0) / Math.max(1, total)

  const drop = useCallback((count: number) => {
    const add: Letter[] = []
    for (let i = 0; i < count; i++)
      add.push({ id: next.current++, t: pick(seed.current++), delay: i * 170 })
    setLetters((l) => [...l, ...add].slice(-24))
  }, [])

  const land = useCallback((l: Letter) => {
    setLetters((ls) => ls.filter((x) => x.id !== l.id))
    setCounts((c) => c.map((v, i) => (i === l.t ? v + 1 : v)))
  }, [])

  const show = useCallback(
    (i: number, byUser = false) => {
      if (byUser) touched.current = Date.now()
      const t = TOPICS[i]
      const share = Math.round((counts[i] / Math.max(1, total)) * 100)
      const line = m.detail(m.topics[i], n.pct(share / 100), n.usd(t.cost, 2), n.pct(t.fail / 100))
      setOpen({ i, n: next.current++ })
      window.clearTimeout(close.current)
      close.current = window.setTimeout(() => setOpen(null), 5000)
      setStatus(m.said(line, i === HOT))
    },
    [counts, total, m, n]
  )

  // Keeps itself busy: a request every couple of seconds, the hot spot now and then.
  const tick = useTick(1800)
  useEffect(() => {
    if (tick === 0) return
    if (Date.now() - touched.current < 5000) return
    drop(1)
    if (tick % 7 === 4) show(HOT)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const userDrop = () => {
    touched.current = Date.now()
    drop(10)
    setStatus(m.dropped(n.int(10)))
  }

  const shown = open ? TOPICS[open.i] : null
  const share = open ? Math.round((counts[open.i] / Math.max(1, total)) * 100) : 0

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          <Btn onClick={userDrop} tone="orange">
            {m.drop(n.int(10))}
          </Btn>
          {TOPICS.map((t, i) => (
            <Btn
              key={t.x}
              onClick={() => show(i, true)}
              pressed={open?.i === i}
              tone={i === HOT ? 'orange' : 'white'}
            >
              {m.open(m.topics[i])}
            </Btn>
          ))}
        </>
      }
    >
      <Readout total={total} fail={avgFail} m={m} n={n} />

      {/* The belt and its legs, between the bins. */}
      {[605, 800, 995].map((x) => (
        <rect key={x} x={x - 3} y={BELT + 8} width={6} height={GROUND - BELT - 8} fill="#2a2230" />
      ))}
      <rect x={470} y={BELT} width={660} height={8} fill="var(--sc-edge)" />
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={476 + i * 24} y={BELT + 2} width={8} height={4} fill="var(--sc-body)" />
      ))}

      {letters.map((l) => {
        const x = TOPICS[l.t].x
        const len = 22 + Math.abs(x - MOUTH.x) + 96
        return (
          <Mover
            key={l.id}
            path={[
              [MOUTH.x, 100],
              [MOUTH.x, BELT - 8],
              [x, BELT - 8],
              [x, BIN_TOP + 36],
            ]}
            ms={Math.round(len / 0.32)}
            delay={l.delay}
            onDone={() => land(l)}
          >
            <Envelope color={TOPICS[l.t].color} />
          </Mover>
        )
      })}

      <Hopper m={m} />

      {/* The bins, each filling with its share of traffic. */}
      {TOPICS.map((t, i) => {
        const x0 = t.x - BIN_W / 2
        const level = Math.min(1, (counts[i] / Math.max(1, total)) * 1.8)
        return (
          <g key={i} onClick={() => show(i, true)} style={{ cursor: 'pointer' }}>
            <rect
              x={x0}
              y={BIN_TOP}
              width={BIN_W}
              height={GROUND - BIN_TOP}
              fill="var(--sc-body)"
            />
            <rect x={x0 - 4} y={BIN_TOP - 4} width={BIN_W + 8} height={6} fill={t.color} />
            <T x={t.x} y={BIN_TOP + 20} size={13} anchor="middle">
              {n.int(counts[i])}
            </T>
            <rect
              x={x0 + 12}
              y={BIN_TOP + 28}
              width={BIN_W - 24}
              height={64}
              fill="var(--sc-deep)"
            />
            <rect
              className="sc-grow"
              x={x0 + 12}
              y={BIN_TOP + 28}
              width={BIN_W - 24}
              height={64}
              fill={t.color}
              opacity={0.85}
              style={{ transform: `scaleY(${level})` }}
            />
            <T
              x={t.x}
              y={GROUND + 24}
              size={12}
              fill={open?.i === i ? t.color : '#b0aaa0'}
              anchor="middle"
            >
              {m.topics[i].toUpperCase()}
            </T>
            {i === HOT && (
              <g className="sc-blink">
                <rect x={x0 + BIN_W - 46} y={BIN_TOP - 24} width={46} height={18} fill="#ff5a4c" />
                <T x={x0 + BIN_W - 23} y={BIN_TOP - 11} size={11} fill="#120c08" anchor="middle">
                  {m.hotTag}
                </T>
              </g>
            )}
          </g>
        )
      })}

      {open && shown && (
        <Bubble
          key={open.n}
          x={shown.x}
          y={BIN_TOP - 28}
          text={m.detail(
            m.topics[open.i],
            n.pct(share / 100),
            n.usd(shown.cost, 2),
            n.pct(shown.fail / 100)
          )}
          tone={open.i === HOT ? 'orange' : 'white'}
        />
      )}
    </Stage>
  )
}
