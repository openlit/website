'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { ARM } from 'lib/roi-game'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/roi'
import { numbers } from 'lib/i18n/numbers'
import { BEAM, crate, crateTop, GEM, PIVOT, STAND } from './beam'
import { Door, useDoor } from './game-door'
import { Btn, Bubble, GROUND, Mover, Panel, Stage, T, textWidth, useStage, useTick } from './kit'
import { GOLD, GREEN, LINE, ORANGE, RED } from './paint'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the beam: fetched when someone heads for it, never with the page.
const loadGame = () => import('./roi-game')
const RoiGame = dynamic(loadGame, { ssr: false })

const COPY = words('roi', en)

/*
 * ROI: a balance beam. Agents land on it one at a time, each on a crate as
 * big as what it costs, with the gems it earned beside it; the otter runs to
 * the other side to keep it level. One costs more than it earns. The beam is
 * also a door, into Tipping Point (roi-game.tsx).
 */

const AGENTS = [
  { cost: 34, value: 1920, x: -170, weight: 1.1, gems: 2 },
  { cost: 21, value: 3439, x: 120, weight: 0.8, gems: 3 },
  { cost: 88, value: 19, x: -140, weight: 1.9, gems: 0 },
  { cost: 27, value: 2610, x: 150, weight: 0.9, gems: 3 },
]
const BOARD = { x: 940, y: 6, w: 202, h: 104 }
const PLAY = { x: 962, y: 122, w: 180, h: 46 }

export default function RoiScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [picked, setPicked] = useState({ i: 0, times: 0, tick: 0 })
  const [landed, setLanded] = useState('')
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(4600 + (picked.times % 2), !way.playing)
  const at = (picked.i + tick - picked.tick) % AGENTS.length
  const turn = `${picked.times}-${tick}`
  const down = landed === turn
  const a = AGENTS[at]
  const roi = a.value / a.cost
  const poor = roi < 1
  const line = m.on(m.agents[at], n.usd(a.cost), n.usd(a.value))
  const said = !down ? m.agents[at] : poor ? m.poor : m.cheer

  const pick = (i: number) => {
    setPicked((p) => ({ i, times: p.times + 1, tick }))
    const { cost, value } = AGENTS[i]
    setStatus(m.on(m.agents[i], n.usd(cost), n.usd(value)))
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => pick((at + 1) % AGENTS.length)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <RoiGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: PIVOT.x - ARM - 20, y: 0, w: 652, h: GROUND }}
          />
        )
      }
      controls={AGENTS.map((_, i) => (
        <Btn
          key={i}
          onClick={() => pick(i)}
          pressed={at === i}
          tone={AGENTS[i].value > AGENTS[i].cost ? 'lime' : 'orange'}
        >
          {m.agents[i]}
        </Btn>
      ))}
    >
      <Squares of={STAND} />
      <g transform={`translate(${PIVOT.x} ${PIVOT.y})`}>
        {/* It dips under the crate; the otter's weight brings most of it back. */}
        <g
          className="sc-ease"
          style={{
            transform: `rotate(${down ? (Math.sign(a.x) * a.weight * 2.4).toFixed(1) : 0}deg)`,
          }}
        >
          <Squares of={BEAM} />
          <g className="sc-ease" style={{ transform: `translateX(${down ? -a.x : 20}px)` }}>
            <SpriteG
              name={down && poor ? 'stressed' : 'otter'}
              x={0}
              y={0}
              px={poor && down ? 3 : 4}
            />
          </g>
          {down ? (
            <g transform={`translate(${a.x} 0)`}>
              <Agent weight={a.weight} poor={poor} tag={m.times(n.dec(roi, roi < 10 ? 1 : 0))} />
              {Array.from({ length: a.gems }, (_, i) => (
                <g key={i} transform={`translate(${46 + i * 26} 0)`} className="rv-pop">
                  <Squares of={GEM} />
                </g>
              ))}
            </g>
          ) : null}
        </g>
        {down ? null : (
          <Mover
            key={turn}
            path={[
              [a.x, -330],
              [a.x, 0],
            ]}
            ms={620}
            delay={700}
            onDone={() => setLanded(turn)}
          >
            <Agent weight={a.weight} poor={poor} />
          </Mover>
        )}
      </g>

      <Board
        rows={[
          [m.cost, n.usd(a.cost), GOLD],
          [m.value, n.usd(a.value), GREEN],
          [m.roi, m.times(n.dec(roi, roi < 10 ? 1 : 0)), poor ? RED : '#c6f24e'],
        ]}
      />
      <Panel {...PLAY} logo>
        <T
          x={PLAY.x + PLAY.w / 2}
          y={PLAY.y + 30}
          size={way.near ? 22 : 20}
          fill={ORANGE}
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>

      <SpriteG name="laptop" x={330} y={GROUND} px={4} />
      <SpriteG name="lantern" x={1290} y={GROUND} px={4} flip />
      <Bubble
        key={`say-${turn}-${down}`}
        x={PIVOT.x + a.x}
        y={GROUND + 2}
        text={picked.times && tick === picked.tick ? line : said}
        tone={poor ? 'orange' : 'lime'}
        below
      />
    </Stage>
  )
}

/** An agent on the crate it costs, its foot on (0, 0), and what it earns for each dollar. */
function Agent({ weight, poor, tag }: { weight: number; poor: boolean; tag?: string }) {
  const { k } = useStage()
  const size = k > 1 ? 19 : 15
  const top = -crateTop(weight)
  const w = tag ? textWidth(tag, size) + 10 : 0
  return (
    <>
      <Squares of={crate(weight, poor)} />
      <SpriteG name="bot" x={0} y={top} px={3} />
      {tag ? (
        <>
          <rect x={-w / 2 - 3} y={top - 56 - size} width={w + 6} height={size + 11} fill={LINE} />
          <rect
            x={-w / 2}
            y={top - 53 - size}
            width={w}
            height={size + 5}
            fill={poor ? RED : '#c6f24e'}
          />
          <T x={0} y={top - 53} size={size} anchor="middle" fill={LINE} weight={700}>
            {tag}
          </T>
        </>
      ) : null}
    </>
  )
}

/** Cost, value and what they make: the table on the ROI page, for whoever is on the beam. */
function Board({ rows }: { rows: [label: string, value: string, fill: string][] }) {
  const { k } = useStage()
  const { x, y, w, h } = BOARD
  return (
    <Panel x={x} y={y} w={w} h={h} logo>
      {rows.map(([name, value, fill], i) => (
        <g key={i}>
          <T x={x + 14} y={y + 28 + i * 30} size={k > 1 ? 16 : 13} fill="#b0aaa0">
            {name}
          </T>
          <T
            x={x + w - 14}
            y={y + 28 + i * 30}
            size={(k > 1 ? 17 : 14) + (i === 2 ? 3 : 0)}
            fill={fill}
            anchor="end"
          >
            {value}
          </T>
        </g>
      ))}
    </Panel>
  )
}
