'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { messages } from 'lib/i18n/config'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import {
  Bubble,
  Btn,
  Coin,
  GROUND,
  Mover,
  Panel,
  Stage,
  T,
  textWidth,
  useStage,
  useTick,
} from './kit'
import type { SceneProps } from '.'

const COPY = messages({
  en: {
    pullNext: 'Pull next weed',
    pullAll: 'Pull all',
    findMore: 'Find more waste',
    weeds: (n: Numbers) => [
      `${n.compact(8000)}-token prompt`,
      'No cache',
      'gpt-5 for FAQs',
      `${n.int(3)} retries`,
      'Long chat history',
      'Same embed twice',
      'Wordy replies',
      'Big model for tags',
    ],
    walking: (w: string) => `Going to the biggest saving: ${w}.`,
    pulled: (v: string) => `Pulled. ${v}, checking...`,
    verified: (w: string, v: string) => `Checked: ${w} saves ${v} a month.`,
    found: (v: string) => `Found ${v} more bits of waste.`,
    full: 'The bed is full. Pull some weeds first.',
    clean: 'No waste left. Find more?',
    saved: 'SAVED',
    next: 'NEXT',
    none: 'NONE',
    checking: 'CHECKING',
    verifiedTag: 'VERIFIED',
  },
  zh: {
    pullNext: '拔下一棵草',
    pullAll: '全部拔掉',
    findMore: '再找浪费',
    weeds: (n: Numbers) => [
      `${n.compact(8000)} token 提示词`,
      '没开缓存',
      'FAQ 用 gpt-5',
      `重试 ${n.int(3)} 次`,
      '对话历史过长',
      '重复做嵌入',
      '回答太啰嗦',
      '打标签用大模型',
    ],
    walking: (w: string) => `先去省得最多的：${w}。`,
    pulled: (v: string) => `拔掉了，${v}，核实中……`,
    verified: (w: string, v: string) => `已核实：${w} 每月省 ${v}。`,
    found: (v: string) => `又找到 ${v} 处浪费。`,
    full: '菜地满了，先拔几棵草。',
    clean: '没有浪费了。再找找？',
    saved: '已节省',
    next: '下一个',
    none: '无',
    checking: '核实中',
    verifiedTag: '已核实',
  },
})
type Copy = (typeof COPY)['en']

/*
 * Improvements: a garden of waste. Each weed is a finding from real traffic
 * (a long prompt, a missing cache, a big model for easy work), signed with
 * what it costs a month. The otter pulls the biggest first, as the findings
 * are ranked, and each pulled change is checked a moment later.
 */

const VALUES = [112, 86, 64, 38, 54, 27, 33, 41]
const SLOTS = [540, 670, 800, 930, 1060]
const CROPS = [475, 605, 735, 865, 995, 1125]

type Weed = { id: number; kind: number; slot: number; grown: boolean }
type Walk = { n: number; from: number; to: number; weed: number }
type Pop = { id: number; x: number; v: number }

function Readout({
  saved,
  next,
  checking,
  verified,
  m,
  n,
}: {
  saved: number
  next: number | null
  checking: boolean
  verified: boolean
  m: Copy
  n: Numbers
}) {
  const perMonth = (v: number) => n.per(n.usd(v), 'mo')
  const { k } = useStage()
  return (
    <g transform={`translate(470 20) scale(${k}) translate(-470 -20)`}>
      <Panel x={470} y={20} w={200} h={80}>
        <T x={484} y={43} size={12} fill="#b0aaa0">
          {m.saved}
        </T>
        <T x={656} y={43} size={14} fill="#c6f24e" anchor="end">
          {perMonth(saved)}
        </T>
        <T x={484} y={63} size={12} fill="#b0aaa0">
          {m.next}
        </T>
        <T x={656} y={63} size={14} fill="#fa7904" anchor="end">
          {next === null ? m.none : perMonth(next)}
        </T>
        {checking ? (
          <g className="sc-blink">
            <T x={484} y={86} size={12} fill="#ffd166">
              {m.checking}...
            </T>
          </g>
        ) : verified ? (
          <g>
            <rect x={486} y={78} width={4} height={4} fill="#c6f24e" />
            <rect x={490} y={82} width={4} height={4} fill="#c6f24e" />
            <rect x={494} y={74} width={4} height={8} fill="#c6f24e" />
            <rect x={498} y={70} width={4} height={4} fill="#c6f24e" />
            <T x={508} y={86} size={12} fill="#c6f24e">
              {m.verifiedTag}
            </T>
          </g>
        ) : null}
      </Panel>
    </g>
  )
}

function Crop({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 2} y={GROUND - 22} width={4} height={18} fill="#3fbf8f" />
      <rect x={x - 10} y={GROUND - 18} width={8} height={6} fill="#3fbf8f" />
      <rect x={x + 2} y={GROUND - 24} width={8} height={6} fill="#3fbf8f" />
      <rect x={x - 4} y={GROUND - 30} width={8} height={8} fill="#c6f24e" />
    </g>
  )
}

function WeedG({ w, name, value, n }: { w: Weed; name: string; value: number; n: Numbers }) {
  const cost = n.per(n.usd(value), 'mo')
  const x = SLOTS[w.slot]
  const top = w.slot % 2 === 0 ? 170 : 206
  const sw = Math.round(Math.max(textWidth(name, 12), textWidth(cost, 12)) + 18)
  return (
    <g>
      <g className="sc-fade" opacity={w.grown ? 1 : 0}>
        <rect x={x - 2} y={top + 36} width={4} height={GROUND - 52 - top - 36} fill="#6b4a1e" />
        <Panel x={x - sw / 2} y={top} w={sw} h={36} edge="#ff8a4c">
          <T x={x} y={top + 16} size={12} anchor="middle">
            {name}
          </T>
          <T x={x} y={top + 30} size={12} fill="#fa7904" anchor="middle">
            {cost}
          </T>
        </Panel>
      </g>
      <g className="sc-grow" style={{ transform: `scaleY(${w.grown ? 1 : 0.05})` }}>
        <rect x={x - 3} y={GROUND - 44} width={6} height={40} fill="#b4410f" />
        <rect x={x - 16} y={GROUND - 30} width={13} height={6} fill="#fa7904" />
        <rect x={x - 20} y={GROUND - 36} width={6} height={6} fill="#fa7904" />
        <rect x={x + 3} y={GROUND - 20} width={13} height={6} fill="#fa7904" />
        <rect x={x + 14} y={GROUND - 26} width={6} height={6} fill="#fa7904" />
        <rect x={x - 8} y={GROUND - 52} width={16} height={10} fill="#ff5a4c" />
        <rect x={x - 3} y={GROUND - 48} width={6} height={4} fill="#ffd166" />
      </g>
    </g>
  )
}

export default function ImprovementsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const names = m.weeds(n)
  const [weeds, setWeeds] = useState<Weed[]>([
    { id: 1, kind: 0, slot: 2, grown: true },
    { id: 2, kind: 1, slot: 0, grown: true },
    { id: 3, kind: 2, slot: 3, grown: true },
    { id: 4, kind: 3, slot: 1, grown: true },
  ])
  const [otterX, setOtterX] = useState(490)
  const [walk, setWalk] = useState<Walk | null>(null)
  const [pops, setPops] = useState<Pop[]>([])
  const [saved, setSaved] = useState(0)
  const [checking, setChecking] = useState(0)
  const [verified, setVerified] = useState(0)
  const [say, setSay] = useState<{ text: string; n: number } | null>(null)
  const [status, setStatus] = useState('')
  const next = useRef(10)
  const pool = useRef(4)
  const weedsRef = useRef(weeds)
  const otterRef = useRef(490)
  const walking = useRef(false)
  const all = useRef(false)
  const touched = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    weedsRef.current = weeds
  }, [weeds])
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const speak = useCallback((text: string) => setSay({ text, n: next.current++ }), [])

  const step = useCallback(() => {
    if (walking.current) return
    const left = weedsRef.current
    if (!left.length) {
      all.current = false
      setStatus(m.clean)
      speak(m.clean)
      return
    }
    const best = left.reduce((a, b) => (VALUES[b.kind] > VALUES[a.kind] ? b : a))
    const x = SLOTS[best.slot]
    const from = otterRef.current
    const to = Math.max(480, Math.min(1120, x + (from <= x ? -40 : 40)))
    walking.current = true
    setWalk({ n: next.current++, from, to, weed: best.id })
    setStatus(m.walking(names[best.kind]))
  }, [m, names, speak])

  const arrive = (w: Walk) => {
    otterRef.current = w.to
    setOtterX(w.to)
    walking.current = false
    setWalk(null)
    const weed = weedsRef.current.find((x) => x.id === w.weed)
    if (!weed) return step()
    const v = VALUES[weed.kind]
    const name = names[weed.kind]
    weedsRef.current = weedsRef.current.filter((x) => x.id !== weed.id)
    setWeeds(weedsRef.current)
    setSaved((s) => s + v)
    setChecking((c) => c + 1)
    setPops((p) => [...p.slice(-4), { id: next.current++, x: SLOTS[weed.slot], v }])
    speak(m.pulled(n.per(n.usdSigned(v), 'mo')))
    later(() => {
      setChecking((c) => c - 1)
      setVerified((c) => c + 1)
      setStatus(m.verified(name, n.usd(v)))
    }, 1100)
    if (all.current) later(step, 700)
  }

  const findMore = useCallback(() => {
    const taken = new Set(weedsRef.current.map((w) => w.slot))
    const free = SLOTS.map((_, i) => i).filter((i) => !taken.has(i))
    if (!free.length) {
      setStatus(m.full)
      speak(m.full)
      return
    }
    const add = free.slice(0, 3).map((slot) => {
      const kind = pool.current % VALUES.length
      pool.current++
      return { id: next.current++, kind, slot, grown: false }
    })
    weedsRef.current = [...weedsRef.current, ...add]
    setWeeds(weedsRef.current)
    later(() => setWeeds((ws) => ws.map((w) => ({ ...w, grown: true }))), 60)
    setStatus(m.found(n.int(add.length)))
    speak(m.found(n.int(add.length)))
  }, [m, n, speak])

  // Keeps itself busy: pulls the next weed, and sows more once the bed is clean.
  const tick = useTick(2800)
  useEffect(() => {
    if (tick === 0 || walking.current || Date.now() - touched.current < 5000) return
    if (weedsRef.current.length) step()
    else findMore()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const pull = (every: boolean) => {
    touched.current = Date.now()
    all.current = every
    step()
  }
  const userFind = () => {
    touched.current = Date.now()
    findMore()
  }

  const nextValue = weeds.length ? Math.max(...weeds.map((w) => VALUES[w.kind])) : null
  const empty = !weeds.length

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          <Btn onClick={() => pull(false)} disabled={empty} tone="orange">
            {m.pullNext}
          </Btn>
          <Btn onClick={() => pull(true)} disabled={empty} tone="orange">
            {m.pullAll}
          </Btn>
          <Btn onClick={userFind} tone="lime">
            {m.findMore}
          </Btn>
        </>
      }
    >
      <Readout
        saved={saved}
        next={nextValue}
        checking={checking > 0}
        verified={verified > 0}
        m={m}
        n={n}
      />

      {/* The bed: dark soil with a plank edge, crops between the weeds. */}
      <rect x={462} y={GROUND - 4} width={676} height={12} fill="#3b2a1a" />
      <rect x={462} y={GROUND + 8} width={676} height={4} fill="#6b4a1e" />
      {CROPS.map((x) => (
        <Crop key={x} x={x} />
      ))}
      {weeds.map((w) => (
        <WeedG key={w.id} w={w} name={names[w.kind]} value={VALUES[w.kind]} n={n} />
      ))}

      {walk ? (
        <Mover
          key={walk.n}
          path={[
            [walk.from, GROUND],
            [walk.to, GROUND],
          ]}
          ms={Math.max(300, Math.abs(walk.to - walk.from) * 4)}
          onDone={() => arrive(walk)}
        >
          <SpriteG name="otter" x={0} y={0} px={4} flip={walk.to < walk.from} />
        </Mover>
      ) : (
        <SpriteG name="otter" x={otterX} y={GROUND} px={4} />
      )}

      {pops.map((p) => (
        <g key={p.id} className="sc-rise">
          <Coin x={p.x - 44} y={GROUND - 74} />
          <T x={p.x + 8} y={GROUND - 69} size={14} fill="#c6f24e" anchor="middle">
            {n.per(n.usdSigned(p.v), 'mo')}
          </T>
        </g>
      ))}

      {say && <Bubble key={say.n} x={otterX} y={164} text={say.text} tone="lime" />}
    </Stage>
  )
}
