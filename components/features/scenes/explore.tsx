'use client'

import dynamic from 'next/dynamic'
import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Door, useDoor } from './game-door'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import { numbers } from 'lib/i18n/numbers'
import en from '@/locales/en/ui/explore'
import { Bubble, Btn, Coin, GROUND, Mover, Stage, T, textWidth, useStage, useTick } from './kit'
import {
  clearOf,
  FLOORS,
  FURNITURE,
  GOLD,
  GREY,
  HOUSE,
  LADDER_X,
  LINE,
  LOOK,
  NIGHT,
  ROOF,
  ROOM,
  roomAt,
  WOOD,
  type Kind,
} from './house'
import type { SceneProps } from '.'

// The game behind the roof's sign: fetched when someone heads for it, never with the page.
const loadGame = () => import('./ghost-game')
const GhostGame = dynamic(loadGame, { ssr: false })

const COPY = words('explore', en)

/*
 * Explore: an agent run as a house. Each step is a room, in the order it
 * happened: in at the front door, along the ground floor, up the ladder and
 * back. The coins in a room are what its step cost. The otter goes through
 * with its lantern, lighting each one, until it finds where the money went. The sign on the
 * roof is also a door: click it to play Ghost Hunt (ghost-game.tsx) in the
 * same house.
 */

type Run = { agent: string; steps: readonly (readonly [Kind, number])[] }

/** Three runs, each with its waste in another room, in the order of the words' `finds`. */
const RUNS: readonly Run[] = [
  {
    agent: 'SUPPORT-AGENT',
    steps: [
      ['model', 0.004],
      ['retrieval', 0.001],
      ['model', 0.006],
      ['tool', 0.002],
      ['model', 0.009],
      ['model', 0.118],
    ],
  },
  {
    agent: 'RESEARCH-AGENT',
    steps: [
      ['model', 0.003],
      ['retrieval', 0.002],
      ['model', 0.092],
      ['tool', 0.001],
      ['model', 0.007],
      ['model', 0.005],
    ],
  },
  {
    agent: 'CHECKOUT-AGENT',
    steps: [
      ['model', 0.005],
      ['tool', 0.002],
      ['model', 0.008],
      ['retrieval', 0.001],
      ['tool', 0.135],
      ['model', 0.011],
    ],
  },
]
const totalOf = (r: Run) => r.steps.reduce((sum, [, cost]) => sum + cost, 0)
/** The room the money went to. */
const worstOf = (r: Run) =>
  r.steps.reduce((most, [, cost], i) => (cost > r.steps[most][1] ? i : most), 0)

type Pt = readonly [number, number]
const OUTSIDE: Pt = [400, GROUND]
/** Where the otter stands in a room. */
const spot = (i: number): Pt => {
  const r = roomAt(i)
  return [r.x + 96, r.y + ROOM.h]
}
/** The way there: straight along a floor, or by the ladder to the other one. */
const route = (from: Pt, to: Pt): Pt[] => {
  const low = FLOORS[0] + ROOM.h
  const a: Pt = [from[0], Math.min(from[1], low)]
  if (a[1] === to[1]) return [from, to]
  return [from, [LADDER_X - 14, a[1]], [LADDER_X - 14, to[1]], to]
}
const lengthOf = (path: Pt[]) =>
  path.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0)

/** The time, outside render (the compiler can't tell a handler from render). */
const now = () => performance.now()

/** What a kind of step has in its room, its floor at y = 0. */
function Furniture({ kind }: { kind: Kind }) {
  return (
    <g>
      {kind === 'model' && <SpriteG name="bot" x={36} y={-22} px={3} />}
      {FURNITURE[kind].map(([d, fill], i) => (
        <path key={i} d={d} fill={fill} />
      ))}
    </g>
  )
}

/** What a step cost, in coins: one, a few, or a heap. */
function Heap({ cost }: { cost: number }) {
  const rows = cost > 0.05 ? 5 : cost > 0.005 ? 2 : 1
  const coins: { x: number; y: number }[] = []
  for (let row = 0; row < rows; row++)
    for (let i = 0; i < rows - row; i++)
      coins.push({ x: (i - (rows - row - 1) / 2) * 14, y: -8 - row * 11 })
  return (
    <g>
      {coins.map((c) => (
        <Coin key={`${c.x} ${c.y}`} {...c} />
      ))}
    </g>
  )
}

const Room = memo(function Room({
  i,
  kind,
  cost,
  name,
  price,
  lit,
  found,
  onPick,
}: {
  i: number
  kind: Kind
  cost: number
  name: string
  price: string
  lit: boolean
  found: boolean
  onPick: (i: number) => void
}) {
  const { k } = useStage()
  const { x, y } = roomAt(i)
  const { wall, tone } = LOOK[kind]
  const right = clearOf(i)
  // Words are bigger on phones; long ones shrink to fit.
  const label = `${i + 1} ${name}`
  const big = 12 * (k > 1 ? 1.4 : 1)
  const size = Math.min(big, (big * (right - 16)) / textWidth(label, big))
  return (
    <g transform={`translate(${x} ${y})`} onClick={() => onPick(i)} style={{ cursor: 'pointer' }}>
      <rect width={ROOM.w} height={ROOM.h} fill={found ? '#7a2222' : wall} />
      {/* Skirting, and a rug of light from the lamp. */}
      <rect y={ROOM.h - 6} width={ROOM.w} height={6} fill="#000" opacity={0.25} />
      <path
        d={`M82 26h28l34 ${ROOM.h - 26}h-96z`}
        fill="#ffe3a3"
        opacity={lit ? 0.16 : 0}
        className="sc-fade"
      />
      <g transform={`translate(4 ${ROOM.h})`}>
        <Furniture kind={kind} />
      </g>
      <g transform={`translate(${right - 42} ${ROOM.h})`}>
        <Heap cost={cost} />
      </g>
      {/* Dark until the lantern has been in. */}
      <rect
        width={ROOM.w}
        height={ROOM.h}
        fill={NIGHT}
        opacity={lit ? 0 : 0.68}
        className="sc-fade"
      />
      <T x={8} y={17} size={size} fill={lit ? tone : '#8d93a3'} weight={700}>
        {label}
      </T>
      {lit && (
        <T
          x={right - 8}
          y={k > 1 ? 40 : 35}
          size={k > 1 ? 20 : 15}
          fill={found ? GOLD : '#f6f2ea'}
          anchor="end"
          weight={700}
        >
          {price}
        </T>
      )}
      {found && (
        <path
          d={`M2 2h${ROOM.w - 4}v${ROOM.h - 4}h-${ROOM.w - 4}z`}
          fill="none"
          stroke={GOLD}
          strokeWidth={4}
          className="sc-blink"
        />
      )}
    </g>
  )
})

/** The house round the rooms: its roof, walls, floors and chimney. */
const House = memo(function House() {
  const { x, w, top } = HOUSE
  return (
    <g>
      <rect x={x + 96} y={-10} width={34} height={60} fill={LINE} />
      <rect x={x + 99} y={-7} width={28} height={57} fill="#9a4a2a" />
      <rect x={x + 92} y={-14} width={42} height={8} fill={LINE} />
      {ROOF.map(([inset, y, fill]) => (
        <g key={y}>
          <rect x={x + inset - 3} y={y - 3} width={w - inset * 2 + 6} height={18} fill={LINE} />
          <rect x={x + inset} y={y} width={w - inset * 2} height={12} fill={fill} />
        </g>
      ))}
      <rect x={x - 3} y={top} width={w + 6} height={GROUND - top} fill={LINE} />
      <rect x={x} y={top} width={w} height={GROUND - top} fill={WOOD} />
    </g>
  )
})

/** The ladder between the floors, in front of the rooms it joins. */
const Ladder = memo(function Ladder() {
  const top = FLOORS[1] + ROOM.h - 26
  const low = FLOORS[0] + ROOM.h
  return (
    <g pointerEvents="none">
      <rect x={LADDER_X - 11} y={FLOORS[1] + ROOM.h} width={22} height={8} fill={NIGHT} />
      <rect x={LADDER_X - 11} y={top} width={4} height={low - top} fill="#e0a868" />
      <rect x={LADDER_X + 7} y={top} width={4} height={low - top} fill="#e0a868" />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={LADDER_X - 7} y={top + 8 + i * 12} width={14} height={3} fill="#a8703a" />
      ))}
    </g>
  )
})

export default function ExploreScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  // Opens with the money found and every light on, so the first frame says what it does.
  const [r, setR] = useState(0)
  const [lit, setLit] = useState<readonly number[]>([0, 1, 2, 3, 4, 5])
  const [at, setAt] = useState(5)
  const [walk, setWalk] = useState<{ path: Pt[]; to: number; id: number } | null>(null)
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const since = useRef(0)
  const ids = useRef(1)

  const run = RUNS[r]
  const total = totalOf(run)
  const worst = worstOf(run)
  const found = !walk && at === worst
  const share = n.pct(Math.round((run.steps[worst][1] / total) * 100) / 100)

  const go = (to: number, from: Pt = at < 0 ? OUTSIDE : spot(at)) =>
    setWalk({ path: route(from, spot(to)), to, id: ids.current++ })
  const arrive = (to: number) => {
    since.current = now()
    setWalk(null)
    setAt(to)
    setLit((l) => (l.includes(to) ? l : [...l, to]))
    const [kind, cost] = run.steps[to]
    const step = m.step(to + 1, run.steps.length, m.kinds[kind], n.usd(cost, 3))
    setStatus(to === worst ? `${step} ${m.finds[r](share)}` : step)
  }
  const nextRun = () => {
    setR((v) => (v + 1) % RUNS.length)
    setLit([])
    setAt(-1)
    setStatus('')
    go(0, OUTSIDE)
  }
  /** On to the next room, or once the money is found, the next run. */
  const next = () => {
    if (walk) return
    if (at === worst || at === run.steps.length - 1) nextRun()
    else go(at + 1)
  }

  const pick = useRef<(i: number) => void>(() => {})
  useEffect(() => {
    pick.current = (i) => {
      if (walk) return
      if (i === at) next()
      else go(i)
    }
  })
  const onPick = useCallback((i: number) => pick.current(i), [])

  // Left alone it goes round by itself.
  const tick = useTick(300, !way.playing)
  useEffect(() => {
    if (tick === 0 || walk) return
    if (!since.current) since.current = now()
    if (now() - since.current > (found ? 4600 : 900)) next()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const [ox, oy] = at < 0 ? OUTSIDE : spot(at)
  const left = walk ? walk.path[walk.path.length - 1][0] < walk.path[0][0] : at > 2
  const bubble = roomAt(worst)
  return (
    <Stage
      label={label}
      status={status}
      onTap={next}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <GhostGame locale={locale} onExit={way.leave} />
        ) : (
          // Over the drawn roof.
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: HOUSE.x, y: -16, w: HOUSE.w, h: HOUSE.top + 14 }}
          />
        )
      }
      controls={
        <>
          <Btn onClick={next} tone="blue">
            {m.next}
          </Btn>
          <Btn onClick={nextRun} tone="orange">
            {m.nextRun}
          </Btn>
        </>
      }
    >
      {/* A lamp by the path, and a letterbox. */}
      <rect x={346} y={GROUND - 92} width={6} height={92} fill={GREY} />
      <rect x={336} y={GROUND - 110} width={26} height={20} fill={LINE} />
      <rect x={339} y={GROUND - 107} width={20} height={14} fill={GOLD} className="sc-blink" />
      <rect x={1186} y={GROUND - 36} width={6} height={36} fill="#7a4a1e" />
      <rect x={1172} y={GROUND - 56} width={36} height={22} fill={LINE} />
      <rect x={1175} y={GROUND - 53} width={30} height={16} fill="#7c8cff" />

      <House />
      {/* Its sign says what it does when you head for it, and now and then by itself. */}
      <Sign
        text={m.run(run.agent)}
        total={n.usd(total, 3)}
        play={way.near || tick % 14 > 8 ? m.play : ''}
      />
      {run.steps.map(([kind, cost], i) => (
        <Room
          key={`${r}-${i}`}
          i={i}
          kind={kind}
          cost={cost}
          name={m.kinds[kind]}
          price={n.usd(cost, 3)}
          lit={lit.includes(i)}
          found={found && i === worst}
          onPick={onPick}
        />
      ))}
      <Ladder />

      <g pointerEvents="none">
        {walk ? (
          <Mover
            key={walk.id}
            path={walk.path}
            ms={Math.max(420, lengthOf(walk.path) * 3)}
            onDone={() => arrive(walk.to)}
          >
            <g className="sc-walk">
              <SpriteG name="lantern" x={0} y={0} px={4} flip={left} />
            </g>
          </Mover>
        ) : (
          <SpriteG name="lantern" x={ox} y={oy} px={4} flip={left} />
        )}
      </g>
      {found && (
        <Bubble
          key={r}
          x={bubble.x + ROOM.w / 2}
          y={bubble.y}
          text={m.finds[r](share)}
          tone="orange"
        />
      )}
    </Stage>
  )
}

/** The sign on the roof: whose run it is and what it cost in all, or the way into the game. */
function Sign({ text, total, play }: { text: string; total: string; play: string }) {
  const { k } = useStage()
  const size = k > 1 ? 18 : 14
  const right = HOUSE.x + HOUSE.w - 44
  const gap = size
  const cost = textWidth(total, size)
  const w = textWidth(text, size) + cost + gap + 24
  const h = size + 16
  return (
    <g transform={`translate(${right - w} ${58 - h})`}>
      <rect width={w} height={h} fill={LINE} />
      <rect x={3} y={3} width={w - 6} height={h - 6} fill="#23232e" />
      {play ? (
        <T
          x={w / 2}
          y={h / 2 + size * 0.36}
          size={size}
          fill="#fa7904"
          anchor="middle"
          weight={700}
        >
          {play}
        </T>
      ) : (
        <>
          <T x={12} y={h / 2 + size * 0.36} size={size}>
            {text}
          </T>
          <T x={w - 10} y={h / 2 + size * 0.36} size={size} fill={GOLD} anchor="end" weight={700}>
            {total}
          </T>
        </>
      )}
    </g>
  )
}
