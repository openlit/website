'use client'

import dynamic from 'next/dynamic'
import { memo, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/topics'
import { numbers } from 'lib/i18n/numbers'
import { Door, useDoor } from './game-door'
import { bubble, COLORS, markOf, NINJA } from './bubbles'
import { Btn, Bubble, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the stacks: fetched when someone heads for it, never with the page.
const loadGame = () => import('./topics-game')
const TopicsGame = dynamic(loadGame, { ssr: false })

const COPY = words('topics', en)

/*
 * Topics: people throw their questions over to the otter, and each lands on
 * the stack of the ones asking the same thing, so the stacks grow into a chart
 * of the traffic. The board beside them is the topics table they make: each
 * one's share, and its cost. Returns fails more than the rest: a hot spot. The
 * stacks are also a door, into Topic Slash (topics-game.tsx).
 */

const TOPICS = [
  { share: 31, cost: 0.04, fail: 6, high: 4 },
  { share: 42, cost: 0.01, fail: 2, high: 6 },
  { share: 19, cost: 0.03, fail: 14, high: 3 },
  { share: 8, cost: 0.02, fail: 3, high: 1 },
]
/** A question in a stack, and where each stack stands. */
const TILE = { w: 74, h: 38 }
const stackAt = (i: number) => 606 + i * 92
const topOf = (i: number) => GROUND - TOPICS[i].high * TILE.h
const HOT = 2
const BOARD = { x: 962, y: 22, w: 180, row: 41 }
const PEOPLE = [270, 336, 402, 468]

/** The way each flies: up from the crowd, over the otter, down on its stack. */
const ARCS = TOPICS.map((_, i) =>
  Array.from({ length: 9 }, (_, n): [number, number] => {
    const [f, x, y] = [n / 8, stackAt(i), topOf(i) - TILE.h / 2]
    const lift = 4 * f * (1 - f) * 90
    return [Math.round(468 + (x - 468) * f), Math.round(250 + (y - 250) * f - lift)]
  })
)

/** A question about one topic, its middle at (0, 0). */
const Question = memo(function Question({ topic }: { topic: number }) {
  return <Squares of={[...bubble(COLORS[topic], TILE.w, TILE.h), ...markOf(topic, 4)]} />
})

function Board({ names, title, hot, picked, values }: BoardProps) {
  const { k } = useStage()
  const { x, y, w, row } = BOARD
  return (
    <Panel x={x} y={y} w={w} h={34 + row * TOPICS.length} logo>
      <T x={x + 14} y={y + 23} size={k > 1 ? 14 : 11} fill="#b0aaa0">
        {title}
      </T>
      {TOPICS.map((t, i) => {
        const top = y + 34 + i * row
        return (
          <g key={i}>
            {picked === i ? (
              <rect x={x + 6} y={top - 4} width={w - 12} height={row - 2} fill="#2a2a33" />
            ) : null}
            <T x={x + 14} y={top + 13} size={k > 1 ? 15 : 12}>
              {names[i]}
            </T>
            {i === HOT ? (
              <g className="sc-blink">
                <rect x={x + 13} y={top + 26} width={w - 26} height={3} fill="#ff5a4c" />
              </g>
            ) : null}
            <rect x={x + 14} y={top + 19} width={w - 28} height={7} fill="#1d1d26" />
            <rect
              x={x + 14}
              y={top + 19}
              width={((w - 28) * t.share) / 50}
              height={7}
              fill={COLORS[i][0]}
            />
            {/* On phones the name needs the room. */}
            {k > 1 ? null : (
              <T
                x={x + w - 14}
                y={top + 13}
                size={11}
                anchor="end"
                fill={i === HOT ? '#ff5a4c' : '#b0aaa0'}
              >
                {i === HOT ? hot : values[i]}
              </T>
            )}
          </g>
        )
      })}
    </Panel>
  )
}
type BoardProps = {
  names: string[]
  title: string
  hot: string
  picked: number
  values: string[]
}

export default function TopicsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [picked, setPicked] = useState({ i: 0, times: 0, tick: 0 })
  const [landed, setLanded] = useState('')
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(4400 + (picked.times % 2), !way.playing)
  const at = (picked.i + tick - picked.tick) % TOPICS.length
  const turn = `${picked.times}-${tick}`
  const joined = landed === turn ? at : -1

  const detail = (i: number) => {
    const { share, cost, fail } = TOPICS[i]
    return m.detail(m.topics[i], n.pct(share / 100), n.usd(cost, 2), n.pct(fail / 100))
  }
  const pick = (i: number) => {
    setPicked((p) => ({ i, times: p.times + 1, tick }))
    setStatus(m.said(detail(i), i === HOT))
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => pick((at + 1) % TOPICS.length)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <TopicsGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: 480, y: 16, w: 664, h: GROUND - 16 }}
          />
        )
      }
      controls={TOPICS.map((_, i) => (
        <Btn
          key={i}
          onClick={() => pick(i)}
          pressed={at === i}
          tone={i === HOT ? 'orange' : 'white'}
        >
          {m.open(m.topics[i])}
        </Btn>
      ))}
    >
      {TOPICS.map((o, i) => (
        <g key={i} transform={`translate(${stackAt(i)} 0)`}>
          {/* A fresh key pops it: another has just landed. */}
          <g
            key={joined === i ? `in-${turn}` : 'out'}
            className={joined === i ? 'sc-join' : undefined}
          >
            {Array.from({ length: o.high }, (_, n) => (
              <g key={n} transform={`translate(${n % 2 ? 3 : -2} ${GROUND - (n + 0.5) * TILE.h})`}>
                <Question topic={i} />
              </g>
            ))}
          </g>
        </g>
      ))}
      <g transform={`translate(516 ${GROUND})`}>
        <SpriteG name="otter" x={0} y={0} px={3} />
        <Squares of={NINJA} />
      </g>
      {landed === turn ? null : (
        <Mover
          key={`in-${turn}`}
          path={ARCS[at]}
          ms={900}
          delay={900}
          onDone={() => setLanded(turn)}
        >
          <Question topic={at} />
        </Mover>
      )}

      <Board
        names={m.topics}
        title={m.table}
        hot={m.hotTag}
        picked={at}
        values={TOPICS.map((o) => n.usd(o.cost, 2))}
      />
      <Panel x={BOARD.x} y={236} w={BOARD.w} h={48} logo>
        <T
          x={BOARD.x + BOARD.w / 2}
          y={267}
          size={way.near ? 22 : 20}
          fill="#fa7904"
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>

      {PEOPLE.map((x, i) => (
        <SpriteG key={x} name={i % 2 ? 'pup' : 'bot'} x={x} y={GROUND} px={4} />
      ))}
      <Bubble
        key={`say-${turn}`}
        x={468}
        y={GROUND + 2}
        text={picked.times && tick === picked.tick ? detail(at) : m.asks[at]}
        tone={at === HOT ? 'orange' : 'white'}
        below
      />
    </Stage>
  )
}
