'use client'

import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { COLS, GRID, TILE, type Kind } from 'lib/data-sources-game'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/data-sources'
import { numbers } from 'lib/i18n/numbers'
import { Door, useDoor } from './game-door'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import { CREAM, LINE } from './paint'
import { BOARD, PIPE, SIGNALS, spot, STORES, TANK, tank, TOWER, TOWER_PARTS } from './pipes'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the pipes: fetched when someone heads for them, never with the page.
const loadGame = () => import('./data-sources-game')
const DataSourcesGame = dynamic(loadGame, { ssr: false })

const COPY = words('data-sources', en)

/*
 * Data sources: a wall of pipes between four stores and OpenLIT's tower. Each
 * turn the pipes swing round to lead another store to the tower, and what it
 * holds is read: traces, metrics, logs. The tanks stay full, and the count of
 * copies stays at zero. The pipes are also a door, into Hook-Up
 * (data-sources-game.tsx).
 */

/** The pipes on the wall: straight or bent. The same ones lead from every store, turned. */
const WALL = 'ILLIIILIIILIIILILIIIILLILIIL'
/** Each store's way across, one side at a time, and the signals it holds. */
const WAYS = [
  { path: 'ESSSEENNEEEE', signals: [0, 1, 2] },
  { path: 'EEESSEEENNNE', signals: [0] },
  { path: 'SENNNESSEEEEE', signals: [1] },
  { path: 'NEENNEEEESSSE', signals: [2] },
] as const
const SIDE = 'NESW'

/** How each pipe is turned for a store, and the middles its reading goes through. */
const LAID = WAYS.map(({ path }, store) => {
  const turns = [...WALL].map((_, i) => (i * 7 + store) % 4)
  const through: [number, number][] = [[GRID.x, GRID.y + (store + 0.5) * TILE]]
  let [i, from] = [store * COLS, 3]
  for (const step of path) {
    const to = SIDE.indexOf(step)
    const bend = (from + 1) % 4 === to ? from : to
    turns[i] = WALL[i] === 'I' ? to % 2 : bend
    through.push([...spot(i)])
    i += [-COLS, 1, COLS, -1][to]
    from = (to + 2) % 4
  }
  const [x, y] = through[through.length - 1]
  through.push([x + TILE / 2, y])
  return { turns, through }
})
const KIND: Record<string, Kind> = { I: 'straight', L: 'bend' }

function Tower({ lit, signals, copies, zero }: TowerProps) {
  const { k } = useStage()
  const mid = TOWER.x + TOWER.w / 2
  return (
    <g>
      <Squares of={TOWER_PARTS} />
      <T x={mid} y={TOWER.top + 26} size={15} fill="#ffb066" anchor="middle" weight={700}>
        OPENLIT
      </T>
      {TOWER.screens.map((y, i) => (
        <g key={y}>
          <rect
            x={TOWER.x + 13}
            y={y + 2}
            width={TOWER.w - 26}
            height={21}
            fill={SIGNALS[i]}
            opacity={lit.includes(i) ? 1 : 0}
            className="sc-fade"
          />
          <T
            x={mid}
            y={y + 18}
            size={k > 1 ? 14 : 12}
            fill={lit.includes(i) ? LINE : '#8d8a94'}
            anchor="middle"
          >
            {signals[i]}
          </T>
        </g>
      ))}
      <T x={mid} y={TOWER.copies + 19} size={11} fill="#b0aaa0" anchor="middle">
        {copies}
      </T>
      <T x={mid} y={TOWER.copies + 47} size={26} fill="#c6f24e" anchor="middle" weight={700}>
        {zero}
      </T>
    </g>
  )
}
type TowerProps = { lit: readonly number[]; signals: string[]; copies: string; zero: string }

export default function DataSourcesScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const [ahead, setAhead] = useState(0)
  const [landed, setLanded] = useState(-1)
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const turn = useTick(3600 + (ahead % 2), !way.playing) + ahead
  const at = turn % STORES.length
  const { turns, through } = LAID[at]
  const { name, ink } = STORES[at]
  const reading = landed === turn

  const connect = (to: number) => {
    setAhead((a) => a + ((to - at + STORES.length) % STORES.length || STORES.length))
    setStatus(m.readingStatus(STORES[to].name))
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => connect((at + 1) % STORES.length)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <DataSourcesGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: TANK.x, y: TOWER.top - 50, w: 680, h: GROUND + 50 - TOWER.top }}
          />
        )
      }
      controls={STORES.map((s, i) => (
        <Btn key={s.name} onClick={() => connect(i)} pressed={at === i} tone="blue">
          {m.connect(s.name)}
        </Btn>
      ))}
    >
      <SpriteG name="lantern" x={330} y={GROUND} px={4} />
      <SpriteG name="pup" x={1290} y={GROUND} px={4} flip />

      <Squares of={BOARD} />
      {[...WALL].map((kind, i) => {
        const [x, y] = spot(i)
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="sc-ease" style={{ transform: `rotate(${turns[i] * 90}deg)` }}>
              <Squares of={PIPE[KIND[kind]]} />
            </g>
          </g>
        )
      })}
      {reading ? (
        <g key={`flow-${turn}`} fill="none" stroke={ink}>
          <path d={`M${through.map((p) => p.join(' ')).join('L')}`} strokeWidth={12} />
          <path
            d={`M${through.map((p) => p.join(' ')).join('L')}`}
            stroke={CREAM}
            strokeWidth={4}
            strokeDasharray="8 16"
            className="rv-ripple"
            style={{ animationDuration: '3s', animationTimingFunction: 'steps(40)' }}
          />
        </g>
      ) : (
        [0, 1, 2].map((i) => (
          <Mover
            key={`${turn}-${i}`}
            path={through}
            ms={1100}
            delay={700 + i * 90}
            onDone={i === 0 ? () => setLanded(turn) : undefined}
          >
            <rect x={-6} y={-6} width={12} height={12} fill={i ? ink : CREAM} />
          </Mover>
        ))
      )}

      {STORES.map((s, row) => {
        const y = GRID.y + row * TILE + (TILE - TANK.h) / 2
        return (
          <g key={s.name}>
            {row === at ? (
              <rect x={TANK.x - 4} y={y - 4} width={TANK.w + 8} height={TANK.h + 8} fill={CREAM} />
            ) : null}
            <Squares of={tank(row, s.ink)} />
            <T x={TANK.x + TANK.w / 2} y={y + 31} size={12} anchor="middle">
              {s.name}
            </T>
          </g>
        )
      })}

      <Tower
        lit={reading ? WAYS[at].signals : []}
        signals={m.signals}
        copies={m.copies}
        zero={n.int(0)}
      />
      <g key={landed} className={landed >= 0 ? 'rv-hop' : undefined}>
        <SpriteG name="otter" x={TOWER.x + TOWER.w / 2} y={TOWER.top - 6} px={3} />
      </g>
      <Panel x={TOWER.x + 4} y={238} w={TOWER.w - 8} h={46} logo>
        <T
          x={TOWER.x + TOWER.w / 2}
          y={268}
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
        x={800}
        y={GROUND + 18}
        text={m.reading(name)}
        tone="white"
        below
      />
    </Stage>
  )
}
