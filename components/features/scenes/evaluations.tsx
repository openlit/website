'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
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

const COPY = messages({
  en: {
    bars: ['Lenient', 'Fair', 'Strict'],
    next: 'Next answer',
    score: 'RELEVANCE',
    passRate: 'PASS RATE',
    bar: 'PASS AT',
    pass: 'PASS',
    fail: 'FAIL',
    answers: [
      'Refunds take 5 to 7 days.',
      'Reset it in Settings > Security.',
      'The store opens at 9am.',
      'I think it might be blue?',
      'Sure! Here is a poem about cats.',
      'Your order ships on Monday.',
      'Try turning it off and on.',
      'The plan includes 3 seats.',
      'Check the docs, probably.',
      'Yes, it works with Python 3.12.',
    ],
    stamped: (s: string, ok: boolean, bar: string) =>
      `Scored ${s}. ${ok ? 'Pass' : 'Fail'} at ${bar}.`,
    saved: (name: string, v: number, bar: string, p: number, n: number) =>
      `${name}: pass at ${bar}. Saved as relevance v${v}. ${p} of ${n} recent answers pass.`,
    barSay: (name: string, bar: string) => `${name}: pass at ${bar}`,
  },
  zh: {
    bars: ['宽松', '适中', '严格'],
    next: '下一个回答',
    score: '相关性',
    passRate: '通过率',
    bar: '及格线',
    pass: '通过',
    fail: '不通过',
    answers: [
      '退款需要 5 到 7 天。',
      '在 设置 > 安全 里重置。',
      '门店早上 9 点开门。',
      '我猜可能是蓝色的？',
      '好的！给你写首关于猫的诗。',
      '订单周一发货。',
      '试试关机再开机。',
      '这个套餐含 3 个席位。',
      '大概去看看文档吧。',
      '支持，兼容 Python 3.12。',
    ],
    stamped: (s: string, ok: boolean, bar: string) =>
      `得分 ${s}，及格线 ${bar}，${ok ? '通过' : '不通过'}。`,
    saved: (name: string, v: number, bar: string, p: number, n: number) =>
      `${name}：及格线 ${bar}，已存为 relevance v${v}。最近 ${n} 个回答通过 ${p} 个。`,
    barSay: (name: string, bar: string) => `${name}：及格线 ${bar}`,
  },
})
type Copy = (typeof COPY)['en']

/*
 * Evaluations: a judge's bench over a conveyor. Answers roll in on cards,
 * stop under the stamp, and get a hidden relevance score revealed and a
 * PASS or FAIL by the bar you set. Moving the bar saves a new version of the
 * score, and the pass rate of the same recent answers changes with it.
 */

const SCORES = [0.92, 0.81, 0.74, 0.42, 0.12, 0.88, 0.58, 0.77, 0.33, 0.95]
const BARS = [0.5, 0.7, 0.85]
const BELT = GROUND - 24
const STOP = 800
const MARK = 76
const CARD_W = 260
const CARD_H = 72
const PUNCH = 54

type Card = { id: number; a: number; leg: 'in' | 'wait' | 'out'; ok?: boolean }

function CardBody({ text, card, m, n }: { text: string; card: Card; m: Copy; n: Numbers }) {
  const s = SCORES[card.a]
  const tone = card.ok ? '#c6f24e' : '#ff5a4c'
  return (
    <Panel x={-CARD_W / 2} y={-CARD_H} w={CARD_W} h={CARD_H} edge="var(--sc-edge)" fill="#f6f2ea">
      <T x={-CARD_W / 2 + 14} y={-CARD_H + 26} size={11} fill="#120c08">
        {text}
      </T>
      <rect x={-CARD_W / 2 + 14} y={-CARD_H + 34} width={110} height={3} fill="#b0aaa0" />
      {card.ok !== undefined && (
        <g className="rv-pop">
          <T x={-CARD_W / 2 + 14} y={-14} size={14} fill="#120c08">
            {n.dec(s, 2)}
          </T>
          <rect x={MARK - 38} y={-38} width={76} height={28} fill={tone} />
          <rect x={MARK - 35} y={-35} width={70} height={22} fill="var(--sc-deep)" />
          <T x={MARK} y={-19} size={13} fill={tone} anchor="middle">
            {card.ok ? m.pass : m.fail}
          </T>
        </g>
      )}
    </Panel>
  )
}

function Board({
  v,
  bar,
  recent,
  m,
  n,
}: {
  v: number
  bar: number
  recent: number[]
  m: Copy
  n: Numbers
}) {
  const { k } = useStage()
  const passed = recent.filter((s) => s >= bar).length
  const rate = recent.length ? Math.round((passed / recent.length) * 100) : 0
  return (
    <g transform={`translate(470 20) scale(${k}) translate(-470 -20)`}>
      <Panel x={470} y={20} w={226} h={98}>
        <T x={486} y={44} size={13} fill="#3fbf8f">
          {`${m.score} v${v}`}
        </T>
        <T x={486} y={66} size={12} fill="#b0aaa0">
          {m.passRate}
        </T>
        <T x={680} y={66} size={15} fill="#f6f2ea" anchor="end">
          {n.pct(rate / 100)}
        </T>
        <T x={486} y={86} size={12} fill="#b0aaa0">
          {m.bar}
        </T>
        <T x={680} y={86} size={14} fill="#ffd166" anchor="end">
          {n.dec(bar, 2)}
        </T>
        {recent.map((s, i) => (
          <rect
            key={i}
            x={486 + i * 19}
            y={96}
            width={15}
            height={10}
            fill={s >= bar ? '#c6f24e' : '#ff5a4c'}
          />
        ))}
      </Panel>
    </g>
  )
}

export default function EvaluationsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const reduce = useReducedMotion()
  const [bar, setBar] = useState(1)
  const [version, setVersion] = useState(3)
  const [recent, setRecent] = useState<number[]>([0.88, 0.42, 0.95, 0.74, 0.58, 0.81])
  const [cards, setCards] = useState<Card[]>([])
  const [down, setDown] = useState(false)
  const [say, setSay] = useState<{
    text: string
    tone: 'lime' | 'orange' | 'white'
    n: number
  } | null>(null)
  const [status, setStatus] = useState('')
  const seq = useRef(0)
  const touched = useRef(0)
  const timers = useRef<number[]>([])
  const barRef = useRef(bar)
  useEffect(() => {
    barRef.current = bar
  }, [bar])
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const busy = cards.some((c) => c.leg !== 'out')

  const next = useCallback(() => {
    if (busy) return
    const id = ++seq.current
    setCards((c) => [
      ...c.filter((x) => x.leg === 'out'),
      { id, a: (id - 1) % SCORES.length, leg: 'in' },
    ])
  }, [busy])

  const arrive = (card: Card) => {
    setCards((c) => c.map((x) => (x.id === card.id ? { ...x, leg: 'wait' } : x)))
    later(() => setDown(true), 200)
    later(() => {
      const t = BARS[barRef.current]
      const s = SCORES[card.a]
      const ok = s >= t
      setCards((c) => c.map((x) => (x.id === card.id ? { ...x, ok } : x)))
      setRecent((r) => [...r.slice(-9), s])
      setSay({
        text: `${n.dec(s, 2)} · ${ok ? m.pass : m.fail}`,
        tone: ok ? 'lime' : 'orange',
        n: card.id,
      })
      setStatus(m.stamped(n.dec(s, 2), ok, n.dec(t, 2)))
    }, 480)
    later(() => setDown(false), 700)
    later(() => setCards((c) => c.map((x) => (x.id === card.id ? { ...x, leg: 'out' } : x))), 1300)
  }

  const pick = (i: number) => {
    touched.current = now()
    if (i === bar) return
    const v = version + 1
    const t = BARS[i]
    const p = recent.filter((s) => s >= t).length
    setBar(i)
    setVersion(v)
    setSay({ text: m.barSay(m.bars[i], n.dec(t, 2)), tone: 'white', n: -v })
    setStatus(m.saved(m.bars[i], v, n.dec(t, 2), p, recent.length))
  }

  useEvery(3200, () => {
    if (now() - touched.current < 5000) return
    next()
  })

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <>
          {m.bars.map((b, i) => (
            <Btn
              key={b}
              onClick={() => pick(i)}
              pressed={bar === i}
              tone={i === 0 ? 'lime' : i === 1 ? 'white' : 'orange'}
            >
              {b}
            </Btn>
          ))}
          <Btn
            onClick={() => {
              touched.current = now()
              next()
            }}
            disabled={busy}
            tone="blue"
          >
            {m.next}
          </Btn>
        </>
      }
    >
      <Board v={version} bar={BARS[bar]} recent={recent} m={m} n={n} />

      {/* Side extras: a pup waiting for answers, an otter with a lantern. */}
      <SpriteG name="pup" x={290} y={GROUND} px={4} />
      <SpriteG name="lantern" x={1330} y={GROUND} px={4} flip />

      {/* The bench's legs, behind everything. */}
      <rect x={700} y={170} width={14} height={BELT - 170} fill="var(--sc-body)" />
      <rect x={886} y={170} width={14} height={BELT - 170} fill="var(--sc-body)" />

      {/* The conveyor. */}
      <rect x={340} y={BELT} width={920} height={8} fill="var(--sc-edge)" />
      <rect x={340} y={BELT} width={920} height={3} fill="#8a8f9c" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={356 + i * 38} y={BELT + 10} width={12} height={12} fill="var(--sc-body)" />
      ))}
      <rect x={340} y={BELT + 8} width={920} height={2} fill="var(--sc-deep)" />

      {cards.map((c) => (
        <Mover
          key={`${c.id}${c.leg === 'out' ? 'o' : 'i'}`}
          path={
            c.leg === 'out'
              ? [
                  [STOP, BELT],
                  [1320, BELT],
                ]
              : [
                  [260, BELT],
                  [STOP, BELT],
                ]
          }
          ms={c.leg === 'out' ? 1500 : 1700}
          onDone={
            c.leg === 'in'
              ? () => arrive(c)
              : c.leg === 'out'
                ? () => setCards((all) => all.filter((x) => x.id !== c.id))
                : undefined
          }
        >
          <CardBody text={m.answers[c.a]} card={c} m={m} n={n} />
        </Mover>
      ))}

      {/* The stamp: its rod hides behind the bench, its head punches down. */}
      <g
        style={{
          transform: `translateY(${down ? PUNCH : 0}px)`,
          transition: reduce
            ? 'none'
            : `transform ${down ? 160 : 260}ms ${down ? 'cubic-bezier(0.5, 0, 1, 1)' : 'ease-out'}`,
        }}
      >
        <rect x={STOP + MARK - 5} y={130} width={10} height={60} fill="#8a8f9c" />
        <rect x={STOP + MARK - 20} y={176} width={40} height={10} fill="#fa7904" />
        <rect x={STOP + MARK - 38} y={186} width={76} height={14} fill="var(--sc-edge)" />
        <rect x={STOP + MARK - 38} y={196} width={76} height={4} fill="#fa7904" />
      </g>

      {/* The judge's bench, with the judge on top. */}
      <rect x={684} y={146} width={232} height={30} fill="var(--sc-edge)" />
      <rect x={684} y={146} width={232} height={4} fill="#fa7904" />
      <rect x={STOP + MARK - 12} y={176} width={24} height={8} fill="var(--sc-body)" />
      <T x={740} y={167} size={11} fill="#f6f2ea" anchor="middle">
        {`v${version}`}
      </T>
      <SpriteG name="bot" x={STOP - 20} y={146} px={4} />

      {say && <Bubble key={say.n} x={STOP - 20} y={88} text={say.text} tone={say.tone} />}
    </Stage>
  )
}
