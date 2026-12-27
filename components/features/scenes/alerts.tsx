'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/alerts'
import { numbers } from 'lib/i18n/numbers'
import { Door, useDoor } from './game-door'
import { Btn, Bubble, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import { CREAM, ORANGE, RED, STEEL } from './paint'
import { AGENTS, CHART, chartOf, columnOf, columnX, footOf, lineOf, MALLET } from './spend'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the chart: fetched when someone heads for it, never with the page.
const loadGame = () => import('./alerts-game')
const AlertsGame = dynamic(loadGame, { ssr: false })

const COPY = words('alerts', en)

/*
 * Alerts: four agents' spend as a chart, with the alert line across it. One
 * climbs, crosses the line and turns red; a message lands in the team's
 * channel at once, and the otter knocks the spend back down. The chart is also
 * a door, into Whack-a-Spike (alerts-game.tsx).
 */

/** What each spends when all is well, and the lines there are, as heights and dollars an hour. */
const USUAL = [60, 72, 46, 66]
const LINES = [
  { up: 88, spend: 75 },
  { up: 108, spend: 100 },
  { up: 128, spend: 125 },
]
const SPIKE = 186
const N = USUAL.length
/** Whose turn it is to spike: never the first, or it would hide the line's label. */
const spikeAt = (n: number) => 1 + (n % (N - 1))
const BOARD = chartOf(N)
const FOOT = footOf(N)
const CARD = { x: 928, y: 46, w: 214, h: 118 }
const PLAY = { x: 928, y: 236, w: 214, h: 48 }

/** How far this turn's spike has got: climbing, over the line, or knocked down. */
type Part = 'up' | 'over' | 'down'

export default function AlertsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [line, setLine] = useState(1)
  const [asked, setAsked] = useState(0)
  const [got, setGot] = useState<{ turn: string; part: Part }>({ turn: '', part: 'up' })
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(5600 + (asked % 2), !way.playing)
  const turn = `${asked}-${tick}`
  const part = got.turn === turn ? got.part : 'up'
  const at = spikeAt(tick + asked)
  const { up, spend } = LINES[line]
  const { floor, x, y, pitch } = CHART
  const mult = n.dec(3.1)

  const move = (by: number) => {
    setLine(line + by)
    setStatus(m.lineAt(n.usd(LINES[line + by].spend)))
  }
  const spike = () => {
    setAsked((v) => v + 1)
    setStatus(m.fired(AGENTS[spikeAt(tick + asked + 1)], mult))
  }
  // It waits on the next column, and comes over to hit this one.
  const on = part === 'down' ? at : (at + 1) % N

  return (
    <Stage
      label={label}
      status={status}
      onTap={spike}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <AlertsGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: x - 6, y: y - 6, w: 670, h: GROUND - y + 6 }}
          />
        )
      }
      controls={
        <>
          <Btn onClick={() => move(1)} disabled={line === LINES.length - 1}>
            {m.raise}
          </Btn>
          <Btn onClick={() => move(-1)} disabled={line === 0}>
            {m.lower}
          </Btn>
          <Btn onClick={spike} tone="orange">
            {m.spike}
          </Btn>
        </>
      }
    >
      <Squares of={BOARD} />
      <g className="sc-ease" style={{ transform: `translateY(${floor - up}px)` }}>
        <Squares of={lineOf(N, part === 'over' ? CREAM : ORANGE)} />
        <LineTag text={m.alertAt(n.per(n.usd(spend), 'hr'))} />
      </g>
      <clipPath id="alerts-chart">
        <rect x={x} y={y - 60} width={N * pitch} height={floor - y + 60} />
      </clipPath>
      <g clipPath="url(#alerts-chart)">
        {USUAL.map((h, i) => (
          <g key={i} transform={`translate(${columnX(i)} ${floor})`}>
            {i !== at || part === 'down' ? (
              <g key={i === at ? turn : 'usual'} className={i === at ? 'sc-join' : undefined}>
                <Squares of={columnOf(h, 'calm')} />
              </g>
            ) : (
              <Mover
                key={`${turn}-${part}`}
                path={
                  part === 'up'
                    ? [
                        [0, SPIKE - h],
                        [0, SPIKE - up],
                      ]
                    : [
                        [0, SPIKE - up],
                        [0, 0],
                      ]
                }
                ms={part === 'up' ? 700 : 500}
                delay={part === 'up' ? 900 : 0}
                onDone={() => {
                  if (part === 'up') setGot({ turn, part: 'over' })
                  else window.setTimeout(() => setGot({ turn, part: 'down' }), 1100)
                }}
              >
                <Squares of={columnOf(SPIKE, part === 'up' ? 'calm' : 'over')} />
              </Mover>
            )}
          </g>
        ))}
      </g>
      <Squares of={FOOT} />
      <Names lit={part === 'over' ? at : -1} />
      <g
        className="sc-ease"
        style={{ transform: `translate(${columnX(on)}px, ${floor - USUAL[on]}px)` }}
      >
        <SpriteG name="otter" x={0} y={0} px={3} />
        <g transform={`translate(16 -18) rotate(${part === 'down' ? 100 : 14})`}>
          <Squares of={MALLET} />
        </g>
      </g>

      {part === 'up' ? null : (
        <Message key={turn} name={AGENTS[at]} text={m.card(mult)} firing={m.firing} />
      )}
      <Panel {...PLAY} logo>
        <T
          x={PLAY.x + PLAY.w / 2}
          y={PLAY.y + 31}
          size={way.near ? 22 : 20}
          fill={ORANGE}
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>
      <Bubble
        key={`say-${turn}-${part}`}
        x={columnX(at)}
        y={GROUND + 6}
        text={part === 'up' ? m.otterCalm : part === 'over' ? m.otterFire : m.otterDone}
        tone={part === 'over' ? 'orange' : 'lime'}
        below
      />
    </Stage>
  )
}

function LineTag({ text }: { text: string }) {
  const { k } = useStage()
  return (
    <T x={CHART.x + 6} y={-8} size={k > 1 ? 14 : 13} fill={ORANGE} weight={700}>
      {text}
    </T>
  )
}

function Names({ lit }: { lit: number }) {
  const { k } = useStage()
  return USUAL.map((_, i) => (
    <T
      key={i}
      x={columnX(i)}
      y={CHART.foot - 8}
      size={k > 1 ? 17 : 13}
      fill={i === lit ? RED : STEEL}
      anchor="middle"
    >
      {AGENTS[i]}
    </T>
  ))
}

/** The one message in #ai-cost, in the shape of a chat post. */
function Message({ name, text, firing }: { name: string; text: string; firing: string }) {
  const { k } = useStage()
  const { x, y, w, h } = CARD
  const size = k > 1 ? 17 : 14
  return (
    <g className="rv-pop">
      <Panel x={x} y={y} w={w} h={h} logo>
        <T x={x + 14} y={y + 26} size={size} fill="#8f9bff">
          #ai-cost
        </T>
        <rect x={x + 14} y={y + 38} width={w - 28} height={2} fill="#2a2a33" />
        <rect x={x + 14} y={y + 50} width={6} height={54} fill={RED} />
        <T x={x + 30} y={y + 62} size={size - 2} fill={RED} weight={700}>
          {firing}
        </T>
        <T x={x + 30} y={y + 82} size={size + 1} weight={700}>
          {name}
        </T>
        <T x={x + 30} y={y + 102} size={size - 1}>
          {text}
        </T>
      </Panel>
    </g>
  )
}
