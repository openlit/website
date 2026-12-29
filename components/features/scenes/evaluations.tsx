'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'lib/motion'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/evaluations'
import { numbers } from 'lib/i18n/numbers'
import { BOARD, CARD, cardOf, COURT, FAIL, mark, WAYS, wig } from './court'
import { Door, useDoor } from './game-door'
import { Btn, Bubble, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import { RED } from './paint'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the courthouse: fetched when someone heads for it, never with the page.
const loadGame = () => import('./evaluations-game')
const EvaluationsGame = dynamic(loadGame, { ssr: false })

const COPY = words('evaluations', en)

/*
 * Evaluations: a courthouse for answers. The otter, in its wig, judges them
 * one at a time: each gets a score, then a tick or a cross by the bar you
 * set, and the failed ones go to the shredder. Moving the bar saves a new
 * version of the score, and the pass rate of the same recent answers changes
 * with it. The courthouse is also a door, into You Be the Judge
 * (evaluations-game.tsx).
 */

const BARS = [0.5, 0.7, 0.85]
const ANSWERS = [
  { score: 0.92, asked: 0, about: 0, polite: true, source: true, coins: 1 },
  { score: 0.12, asked: 3, about: 1, polite: false, source: false, coins: 3 },
  { score: 0.81, asked: 2, about: 2, polite: true, source: true, coins: 3 },
  { score: 0.42, asked: 1, about: 2, polite: true, source: false, coins: 1 },
  { score: 0.95, asked: 3, about: 3, polite: true, source: true, coins: 1 },
  { score: 0.58, asked: 0, about: 0, polite: true, source: false, coins: 3 },
  { score: 0.74, asked: 1, about: 1, polite: true, source: false, coins: 1 },
  { score: 0.33, asked: 2, about: 0, polite: false, source: true, coins: 1 },
]
/** Milliseconds each answer is up, and how long before the stamp comes down. */
const TURN_MS = 3000
const STAMP_MS = 1100
const RATE = { x: 1016, y: 34, w: 134 }
/** The bar's sign, clear of the numbers beside it. */
const SIGN = { ...BOARD, x: 590, w: 418 }
const QUEUE = [270, 340, 410]
const PEOPLE = [1210, 1270]

const CARDS = ANSWERS.map((a) => <Squares key={a.score} of={cardOf(a)} />)
const TICK = <Squares of={mark(true, 13, '#1f9d63')} />
const CROSS = <Squares of={mark(false, 13, RED)} />
// Only the shredder: the pups' side has the numbers here.
const SHREDDER = WAYS.filter(([x, y]) => x < CARD.x && y > 225)

/** The pass rate of the last answers, each a square. */
function Rate({ title, rate, recent }: { title: string; rate: string; recent: boolean[] }) {
  const { k } = useStage()
  const { x, y, w } = RATE
  return (
    <Panel x={x} y={y} w={w} h={108} logo>
      <T x={x + 13} y={y + 25} size={k > 1 ? 14 : 12} fill="#b0aaa0">
        {title}
      </T>
      <T x={x + 13} y={y + 62} size={30} weight={700}>
        {rate}
      </T>
      {recent.map((ok, i) => (
        <rect
          key={i}
          x={x + 12 + i * 14}
          y={y + 78}
          width={11}
          height={14}
          fill={ok ? '#3fbf8f' : RED}
        />
      ))}
    </Panel>
  )
}

export default function EvaluationsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const reduce = useReducedMotion()
  const [bar, setBar] = useState(1)
  const [version, setVersion] = useState(3)
  const [picked, setPicked] = useState(0)
  const [stamped, setStamped] = useState('')
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(TURN_MS, !way.playing)
  const at = (picked + tick) % ANSWERS.length
  const turn = `${picked}-${tick}`
  const { score } = ANSWERS[at]
  const ok = score >= BARS[bar]
  const down = stamped === turn

  useEffect(() => {
    const id = window.setTimeout(() => setStamped(turn), STAMP_MS)
    return () => window.clearTimeout(id)
  }, [turn])

  const recent = ANSWERS.map((a) => a.score >= BARS[bar])
  const passed = recent.filter(Boolean).length
  const pick = (i: number) => {
    if (i === bar) return
    const p = ANSWERS.filter((a) => a.score >= BARS[i]).length
    setBar(i)
    setVersion(version + 1)
    setStatus(m.saved(m.bars[i], version + 1, n.dec(BARS[i], 2), p, ANSWERS.length))
  }
  const next = () => {
    const s = ANSWERS[(at + 1) % ANSWERS.length].score
    setPicked(picked + 1)
    setStatus(m.stamped(n.dec(s, 2), s >= BARS[bar], n.dec(BARS[bar], 2)))
  }

  const { x, y, w, h } = SIGN
  return (
    <Stage
      label={label}
      status={status}
      onTap={next}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <EvaluationsGame locale={locale} onExit={way.leave} />
        ) : (
          <Door way={way} label={m.playLabel} frame={f} at={{ x, y: -25, w: 560, h: 325 }} />
        )
      }
      controls={
        <>
          {m.bars.map((b, i) => (
            <Btn key={b} onClick={() => pick(i)} pressed={bar === i} tone="orange">
              {b}
            </Btn>
          ))}
          <Btn onClick={next} tone="blue">
            {m.next}
          </Btn>
        </>
      }
    >
      <Squares of={COURT} />
      <Squares of={SHREDDER} />

      {/* Who judges, and by what bar. */}
      <SpriteG name="otter" x={CARD.x} y={y - 2} px={3} />
      <Squares of={wig(CARD.x, y - 53)} />
      <Panel x={x} y={y} w={w} h={h} logo>
        <T x={x + 20} y={y + 37} size={19} fill="#3fbf8f" weight={700}>
          {`${m.score} v${version}`}
        </T>
        <T x={x + w - 20} y={y + 37} size={19} fill="#ffd166" anchor="end" weight={700}>
          {`≥ ${n.dec(BARS[bar], 2)}`}
        </T>
      </Panel>

      {/* The answer being judged: stamped, then off to people or to the shredder. */}
      <Mover
        key={turn}
        path={[[CARD.x, CARD.y], reduce ? [CARD.x, CARD.y] : [ok ? 1240 : FAIL.x, ok ? 120 : 230]]}
        ms={420}
        delay={STAMP_MS + 900}
      >
        <g className="rv-pop">{CARDS[at]}</g>
        {down ? (
          <g transform="rotate(-8)">
            <g className="sc-join">{ok ? TICK : CROSS}</g>
          </g>
        ) : null}
      </Mover>

      <Rate title={m.passRate} rate={n.pct(passed / ANSWERS.length)} recent={recent} />
      <Panel x={RATE.x} y={160} w={RATE.w} h={48} logo>
        <T
          x={RATE.x + RATE.w / 2}
          y={191}
          size={way.near ? 21 : 19}
          fill="#fa7904"
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>

      {QUEUE.map((qx) => (
        <SpriteG key={qx} name="bot" x={qx} y={GROUND} px={4} />
      ))}
      {PEOPLE.map((px) => (
        <SpriteG key={px} name="pup" x={px} y={GROUND} px={4} flip />
      ))}
      {down ? (
        <Bubble
          key={`say-${turn}`}
          x={CARD.x}
          y={GROUND + 2}
          text={`${n.dec(score, 2)} · ${ok ? m.pass : m.fail}`}
          tone={ok ? 'lime' : 'orange'}
          below
        />
      ) : null}
    </Stage>
  )
}
