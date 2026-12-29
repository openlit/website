'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { LANE, LANES, OTTER_X } from 'lib/toolkit-game'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/toolkit'
import { CARD, INK, SHOP, TOOL } from './bench'
import { Door, useDoor } from './game-door'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, useTick } from './kit'
import { CREAM, GOLD, LINE, NIGHT, STEEL } from './paint'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the bench: fetched when someone heads for it, never with the page.
const loadGame = () => import('./toolkit-game')
const ToolkitGame = dynamic(loadGame, { ssr: false })

const COPY = words('toolkit', en)

/*
 * Toolkit: a workshop on four shelves, an agent on each. The otter sends the
 * same tool along every shelf at once: a skill, a prompt, the rules, the MCP
 * servers. Then it publishes, and every agent's tag moves to the new version
 * together. The shelves are also a door, into Tool Toss (toolkit-game.tsx).
 */

/** Where each shelf's agent stands. */
const AGENTS = [620, 540, 700, 580]
/** A round: each tool in turn, then a new version. */
const ROUND = TOOL.length + 1
const TRAY = { x: 1036, y: 50, w: 108, h: 170 }

/** An agent's tag: the version it runs, and a light for each tool it has. */
function Tag({ v, has }: { v: number; has: number }) {
  return (
    <g>
      <rect x={-31} y={-20} width={62} height={40} fill={LINE} />
      <rect x={-29} y={-18} width={58} height={36} fill={CREAM} />
      <rect x={-27} y={-16} width={54} height={32} fill={NIGHT} />
      <T x={0} y={0} size={15} fill={GOLD} anchor="middle" weight={700}>
        v{v}
      </T>
      {INK.map((ink, i) => (
        <rect
          key={i}
          x={-23 + i * 12}
          y={6}
          width={10}
          height={6}
          fill={i < has ? ink : '#2b2b36'}
        />
      ))}
    </g>
  )
}

export default function ToolkitScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const [ahead, setAhead] = useState(0)
  const [landed, setLanded] = useState(-1)
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const turn = useTick(2800 + (ahead % 2), !way.playing) + ahead
  const at = turn % ROUND
  const round = Math.floor(turn / ROUND)
  const publishing = at === ROUND - 1
  const version = 1 + round + (publishing ? 1 : 0)
  // From the second round on they have everything, and get it afresh.
  const has = round || publishing ? TOOL.length : landed === turn ? at + 1 : at

  const goTo = (to: number) => {
    const next = turn + ((to - at + ROUND) % ROUND || ROUND)
    setAhead((a) => a + next - turn)
    const v = 1 + Math.floor(next / ROUND)
    setStatus(to === ROUND - 1 ? m.publishedStatus(v + 1) : m.handed(m.spoken[to], v))
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => goTo((at + 1) % ROUND)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <ToolkitGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: LANE.x0 - 40, y: 30, w: 770, h: GROUND - 30 }}
          />
        )
      }
      controls={
        <>
          {m.give.map((g, i) => (
            <Btn
              key={g}
              onClick={() => goTo(i)}
              tone={i === 2 ? 'blue' : i === 0 ? 'lime' : 'orange'}
            >
              {g}
            </Btn>
          ))}
          <Btn onClick={() => goTo(ROUND - 1)} tone="lime">
            {m.publish(version + 1)}
          </Btn>
        </>
      }
    >
      <SpriteG name="lantern" x={300} y={GROUND} px={4} />
      <SpriteG name="pup" x={1290} y={GROUND} px={4} flip />

      <Squares of={SHOP} />
      {LANES.map((y, i) => (
        <g key={i}>
          <SpriteG name={i % 3 === 2 ? 'laptop' : 'bot'} x={AGENTS[i]} y={y} px={3} />
          <g transform={`translate(${AGENTS[i] + 66} ${y - 23})`}>
            <g key={version} className="sc-join">
              <Tag v={version} has={has} />
            </g>
          </g>
        </g>
      ))}

      <g className="sc-ease" style={{ transform: `translateY(${LANES[turn % LANES.length]}px)` }}>
        <SpriteG name="otter" x={OTTER_X + 4} y={4} px={3} />
      </g>

      {/* The same tool along every shelf, one just behind the other. */}
      {publishing
        ? null
        : LANES.map((y, i) =>
            landed === turn ? null : (
              <Mover
                key={`${turn}-${i}`}
                path={[
                  [LANE.x1 - 10, y - 22],
                  [AGENTS[i] + 98, y - 22],
                ]}
                ms={420}
                delay={500 + i * 130}
                onDone={i === LANES.length - 1 ? () => setLanded(turn) : undefined}
              >
                <Squares of={TOOL[at]} />
              </Mover>
            )
          )}

      <Panel x={TRAY.x} y={TRAY.y} w={TRAY.w} h={TRAY.h} logo>
        <g key={version} className="sc-join">
          <T
            x={TRAY.x + TRAY.w / 2}
            y={TRAY.y + 34}
            size={24}
            fill={publishing ? GOLD : CREAM}
            anchor="middle"
            weight={700}
          >
            v{version}
          </T>
        </g>
        {TOOL.map((of, i) => (
          <g
            key={i}
            transform={`translate(${TRAY.x + 31 + (i % 2) * 46} ${TRAY.y + 72 + Math.floor(i / 2) * 54})`}
          >
            <Squares
              of={CARD.map(([x, y, w, h, fill]) => [
                ...([x, y, w, h] as const),
                fill === CREAM ? (at === i || publishing ? INK[i] : STEEL) : fill,
              ])}
            />
            <g transform="scale(0.86)">
              <Squares of={of} />
            </g>
          </g>
        ))}
      </Panel>
      <Panel x={TRAY.x} y={240} w={TRAY.w} h={46} logo>
        <T
          x={TRAY.x + TRAY.w / 2}
          y={270}
          size={way.near ? 20 : 18}
          fill="#fa7904"
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>

      <Bubble
        key={`say-${turn}`}
        x={OTTER_X - 60}
        y={GROUND + 6}
        text={publishing ? m.published(version) : m.same[at]}
        tone={publishing ? 'orange' : 'lime'}
        below
      />
    </Stage>
  )
}
