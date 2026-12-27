'use client'

import dynamic from 'next/dynamic'
import { memo, useMemo, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { BELT, CELL, COLS, CRATE, SMALL } from 'lib/datasets-game'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/datasets'
import { numbers } from 'lib/i18n/numbers'
import { Door, useDoor } from './game-door'
import { Bubble, Btn, GROUND, Mover, Panel, Stage, T, useTick } from './kit'
import { CREAM, LINE } from './paint'
import {
  BELT_PARTS,
  BIN_PARTS,
  box,
  CRATE_PARTS,
  HIGH,
  LIP,
  page,
  SHELF_PARTS,
  SLOTS,
  WIDE,
} from './packing'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the crate: fetched when someone heads for it, never with the page.
const loadGame = () => import('./datasets-game')
const DatasetsGame = dynamic(loadGame, { ssr: false })

const COPY = words('datasets', en)

/*
 * Datasets: a packing hall. Examples from production ride in on a belt; the
 * otter fits the good ones into a crate, and the cracked ones ride on into
 * the bin. A full crate goes on the shelf as the next version, and one of
 * them is pinned for experiments. The crate is also a door, into Pack It
 * (datasets-game.tsx).
 */

/** How the crate fills: a letter for each example, a number where it starts full. */
const PLAN = ['aabbbcdd', 'aeebcccd', 'aeeffffd', '00011222', '03314424', '33014444']
/** What comes down the belt, in turn; `x` is a cracked one. */
const TURNS = ['f', 'e', 'a', 'x', 'c', 'b', 'd']
const GAP = 112
/** Where the belt is when the otter takes one: over the crate. */
const TAKE = 800

type Cell = readonly [col: number, row: number]
const cellsOf = (of: string): Cell[] =>
  PLAN.flatMap((line, r) => [...line].flatMap((ch, c): Cell[] => (ch === of ? [[c, r]] : [])))

/** Each example: its cells from its own corner, its size, and where it goes. */
const EXAMPLES = Object.fromEntries(
  TURNS.map((of, i) => {
    const cells = of === 'x' ? ([[0, 0], [1, 0], [1, 1]] as Cell[]) : cellsOf(of) // prettier-ignore
    const [c0, r0] = [Math.min(...cells.map(([c]) => c)), Math.min(...cells.map(([, r]) => r))]
    const own = cells.map(([c, r]): Cell => [c - c0, r - r0])
    const [w, h] = [Math.max(...own.map(([c]) => c)) + 1, Math.max(...own.map(([, r]) => r)) + 1]
    return [of, { cells: own, w, h, c0, r0, paint: i % 5, broken: of === 'x' }]
  })
)

/** An example, its middle at (0, 0). */
const Example = memo(function Example({ of, s }: { of: string; s: number }) {
  const { cells, w, h, paint, broken } = EXAMPLES[of]
  return (
    <Squares
      of={cells.flatMap(([c, r]) => page((c - w / 2) * s, (r - h / 2) * s, s, paint, broken))}
    />
  )
})

function Version({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <Squares of={box(x, y)} />
      <T x={x} y={y - 13} size={14} anchor="middle" fill={LINE} weight={700}>
        v{n}
      </T>
    </g>
  )
}

const slotOf = (n: number) => SLOTS[(n - 1) % SLOTS.length]

export default function DatasetsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const [ahead, setAhead] = useState(0)
  const [pinned, setPinned] = useState({ v: 2, at: -1 })
  const [landed, setLanded] = useState(-1)
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const turn = useTick(2300 + (ahead % 2), !way.playing) + ahead
  const at = turn % TURNS.length
  const draft = 3 + Math.floor(turn / TURNS.length)
  const now = EXAMPLES[TURNS[at]]
  const inside = TURNS.slice(0, landed === turn ? at + 1 : at)
  const items = (v: number) => n.int(v * 40)
  const last = draft - 1

  const add = () => {
    setAhead((a) => a + 1)
    setStatus(m.added(draft, n.int(draft * 40 - 40 + at * 5)))
  }
  const save = () => {
    setAhead((a) => a + TURNS.length - at)
    setStatus(m.savedStatus(draft, items(draft), draft + 1))
  }
  const pin = () => {
    setPinned({ v: last, at: turn })
    setStatus(m.pinnedStatus(last, items(last)))
  }
  const says =
    pinned.at === turn
      ? m.pinned(last, items(last))
      : at === 0 && turn > 0
        ? m.saved(last, items(last))
        : now.broken
          ? m.cracked
          : m.packing

  return (
    <Stage
      label={label}
      status={status}
      onTap={add}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <DatasetsGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: 466, y: 14, w: 674, h: GROUND - 14 }}
          />
        )
      }
      controls={
        <>
          <Btn onClick={add} tone="orange">
            {m.add}
          </Btn>
          <Btn onClick={save} tone="lime">
            {m.save}
          </Btn>
          <Btn onClick={pin} tone="blue">
            {m.pin}
          </Btn>
        </>
      }
    >
      <SpriteG name="lantern" x={330} y={GROUND} px={4} />
      <SpriteG name="pup" x={1290} y={GROUND} px={4} flip />

      <Squares of={SHELF_PARTS} />
      {[2, 1, 0].map((back) => {
        const v = last - back
        if (v < 1) return null
        const [x, y] = slotOf(v)
        // The newest comes over from the crate.
        return (
          <g key={v}>
            {back === 0 && at === 0 && turn > 0 ? (
              <Mover
                path={[
                  [CRATE.x + WIDE / 2 - x, CRATE.y + HIGH / 2 - y],
                  [70, CRATE.y - 60 - y],
                  [0, 0],
                ]}
                ms={700}
              >
                <Version n={v} x={x} y={y} />
              </Mover>
            ) : (
              <Version n={v} x={x} y={y} />
            )}
            {v === pinned.v ? <SpriteG name="flag" x={x + 22} y={y - 38} px={1.6} /> : null}
          </g>
        )
      })}

      <Squares of={BELT_PARTS} />
      {/* The belt moves on one place each turn; the otter has taken what's gone past the crate, but for the cracked one. */}
      {[-2, -1, 0, 1, 2, 3].map((k) => {
        const id = turn + k
        const of = TURNS[(id + TURNS.length) % TURNS.length]
        const { broken, h } = EXAMPLES[of]
        const gone = !broken && k <= 0
        const x = Math.min(BELT.x1 + 26, TAKE - k * GAP)
        const y = k < -1 ? BELT.y + 170 : BELT.y - (h * SMALL) / 2
        if (id < 0 || (gone && k < 0)) return null
        return (
          <g
            key={id}
            className="sc-ease"
            style={{ transform: `translate(${x}px, ${y}px)`, opacity: gone ? 0 : 1 }}
          >
            <Example of={of} s={SMALL} />
          </g>
        )
      })}
      <Squares of={BIN_PARTS} />

      <Squares of={CRATE_PARTS} />
      <CrateFill />
      {inside.map((of) => {
        const { broken, c0, r0, w, h } = EXAMPLES[of]
        if (broken) return null
        return (
          <g
            key={of}
            transform={`translate(${CRATE.x + (c0 + w / 2) * CELL} ${CRATE.y + (r0 + h / 2) * CELL})`}
          >
            <g className={of === TURNS[at] ? 'sc-join' : undefined}>
              <Example of={of} s={CELL} />
            </g>
          </g>
        )
      })}
      <T x={CRATE.x} y={LIP.y + 15} size={14} fill={CREAM} weight={700}>
        v{draft}
      </T>
      {TURNS.filter((of) => of !== 'x').map((of, i) => (
        <g key={of}>
          <rect x={CRATE.x + 40 + i * 20} y={LIP.y + 5} width={16} height={10} fill={LINE} />
          {inside.includes(of) ? (
            <rect x={CRATE.x + 42 + i * 20} y={LIP.y + 7} width={12} height={6} fill="#ffd166" />
          ) : null}
        </g>
      ))}

      {now.broken || landed === turn ? null : (
        <Mover
          key={turn}
          path={[
            [TAKE, BELT.y - 20],
            [CRATE.x + (now.c0 + now.w / 2) * CELL, CRATE.y + (now.r0 + now.h / 2) * CELL],
          ]}
          ms={420}
          delay={500}
          onDone={() => setLanded(turn)}
        >
          <Example of={TURNS[at]} s={CELL} />
        </Mover>
      )}
      <g key={landed} className={landed >= 0 ? 'rv-hop' : undefined}>
        <SpriteG name="otter" x={986} y={GROUND} px={4} />
      </g>

      <Panel x={474} y={240} w={156} h={46} logo>
        <T x={552} y={270} size={way.near ? 22 : 20} fill="#fa7904" anchor="middle" weight={700}>
          {m.play}
        </T>
      </Panel>
      <Bubble
        key={`say-${pinned.at === turn ? 'pin' : turn}`}
        x={986}
        y={GROUND + 2}
        text={says}
        tone={now.broken ? 'orange' : 'white'}
        below
      />
    </Stage>
  )
}

/** The part of the crate that's packed from the start. */
const CrateFill = memo(function CrateFill() {
  return PLAN.flatMap((line, r) =>
    [...line].map((ch, c) =>
      ch >= '0' && ch <= '9' && c < COLS ? (
        <Squares
          key={`${r}-${c}`}
          of={page(CRATE.x + c * CELL, CRATE.y + r * CELL, CELL, Number(ch))}
        />
      ) : null
    )
  )
})
