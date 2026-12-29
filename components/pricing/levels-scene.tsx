'use client'

import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'
import { SpriteG, type SpriteName } from '@/components/home/pixel-critters'
import { Door, useDoor } from '@/components/features/scenes/game-door'
import {
  Btn,
  Bubble,
  GROUND,
  Mover,
  Panel,
  Stage,
  T,
  useStage,
  useTick,
  type Tone,
} from '@/components/features/scenes/kit'
import { LINE, STEEL } from '@/components/features/scenes/paint'
import { type Locale } from 'lib/i18n/config'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/levels-scene'
import { numbers } from 'lib/i18n/numbers'
import { TONES, TRACKS } from './castle'

// The game inside the castle: fetched when someone heads for it, never with the page.
const loadGame = () => import('./pricing-game')
const PricingGame = dynamic(loadGame, { ssr: false })

/*
 * Pricing's hero: a castle with a floor for each plan. The otter starts in
 * its own hut, by its own server (Self-hosted), and takes the lift up a floor
 * at a time: Free, Pro, Max, then Enterprise under the crown. Each floor it
 * reaches lights up, with room for a bigger crew. The castle is also a door,
 * into Plan Pinball (pricing-game.tsx). Everything a phone must see sits
 * between x 450 and 1150.
 */

const COPY = words('levels-scene', en)

const CASTLE = { x0: 652, x1: 1032, storey: 60 }
const LIFT = 622
const HUT = 548
const SAYS: Tone[] = ['white', 'lime', 'orange', 'blue', 'orange']
/** Who works on each floor: a bigger plan, a bigger crew. */
const CREWS: { name: SpriteName; x: number }[][] = [
  [{ name: 'laptop', x: 960 }],
  [
    { name: 'laptop', x: 900 },
    { name: 'bot', x: 960 },
    { name: 'pup', x: 1004 },
  ],
  [
    { name: 'bot', x: 850 },
    { name: 'laptop', x: 898 },
    { name: 'bot', x: 940 },
    { name: 'pup', x: 976 },
    { name: 'bot', x: 1010 },
  ],
  [
    { name: 'flag', x: 880 },
    { name: 'bot', x: 1004 },
  ],
]
/** The floor a stop is on: the hut and Free share the ground. */
const floorY = (stop: number) => GROUND - Math.max(0, stop - 1) * CASTLE.storey

function Crown({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-10} y={-4} width={20} height={8} fill="#b7791f" />
      <rect x={-10} y={-12} width={4} height={8} fill="#ffd166" />
      <rect x={-2} y={-14} width={4} height={10} fill="#ffd166" />
      <rect x={6} y={-12} width={4} height={8} fill="#ffd166" />
      <rect x={-8} y={-4} width={16} height={4} fill="#ffd166" />
      <rect x={-2} y={-2} width={4} height={3} fill="#ff5a4c" />
    </g>
  )
}

/** Fireworks over the castle: sparks that rise and fade. */
function Fireworks() {
  const [x, y] = [840, 90]
  const sparks = [
    [-150, -70, '#ffd166'],
    [-60, -98, '#fa7904'],
    [30, -84, '#c6f24e'],
    [120, -96, '#7c8cff'],
    [-205, -50, '#ff5a4c'],
    [190, -62, '#ffd166'],
  ] as const
  return (
    <g>
      {sparks.map(([dx, dy, c], i) => (
        <g key={i} className="sc-rise" style={{ animationDelay: `${i * 90}ms` }}>
          <rect x={x + dx - 2} y={y + dy - 8} width={4} height={16} fill={c} />
          <rect x={x + dx - 8} y={y + dy - 2} width={16} height={4} fill={c} />
          <rect x={x + dx - 2} y={y + dy - 2} width={4} height={4} fill="#fff" />
        </g>
      ))}
    </g>
  )
}

/** One plan's floor: its wall, name and monthly tokens, and its crew. Lit when the otter's there. */
function Floor({
  i,
  name,
  tracks,
  lit,
}: {
  i: number
  name: string
  tracks: string
  lit: boolean
}) {
  const { k } = useStage()
  const { x0, x1, storey } = CASTLE
  const [mid, light, dark] = TONES[i]
  const foot = GROUND - i * storey
  const top = foot - storey
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={storey} fill="#1d1d26" />
      <rect
        x={x0}
        y={top}
        width={x1 - x0}
        height={storey}
        fill={dark}
        className="sc-ease"
        style={{ opacity: lit ? 0.75 : 0.22 }}
      />
      {/* Brick courses. */}
      {[0, 1, 2].map((r) =>
        Array.from({ length: 7 }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={x0 + 14 + c * 54 + (r % 2) * 26}
            y={top + 14 + r * 14}
            width={18}
            height={3}
            fill="#000"
            opacity={0.22}
          />
        ))
      )}
      {CREWS[i].map((c, n) => (
        <SpriteG
          key={n}
          name={c.name}
          x={c.x}
          y={foot - 6}
          px={i === 2 ? 2 : 2.5}
          flip={n % 2 > 0}
        />
      ))}
      {i === 3 ? <Crown x={880} y={foot - 50} /> : null}
      <T x={x0 + 14} y={top + 26} size={k > 1 ? 20 : 16} fill={lit ? light : mid} weight={700}>
        {name}
      </T>
      {tracks ? (
        <T x={x0 + 14} y={top + 45} size={k > 1 ? 15 : 12} fill="#d9d4cb">
          {tracks}
        </T>
      ) : null}
      <rect x={x0 - 4} y={foot - 6} width={x1 - x0 + 8} height={6} fill={LINE} />
      <rect x={x0 - 4} y={foot - 6} width={x1 - x0 + 8} height={3} fill={mid} />
    </g>
  )
}

/** The stone round the floors: two towers, battlements along the top, and a flag. */
function Walls() {
  const { x0, x1, storey } = CASTLE
  const top = GROUND - storey * 4
  const wall = (x: number, w: number, y: number) => (
    <g key={x}>
      <rect x={x} y={y} width={w} height={GROUND - y} fill="var(--sc-face)" />
      <rect x={x} y={y} width={4} height={GROUND - y} fill="var(--sc-edge)" />
      {Array.from({ length: 9 }, (_, r) => (
        <rect
          key={r}
          x={x + (r % 2 ? 6 : w - 16)}
          y={y + 24 + r * 27}
          width={10}
          height={3}
          fill="var(--sc-body)"
        />
      ))}
      {[0, w / 2 - 5, w - 10].map((c) => (
        <rect key={c} x={x + c} y={y - 9} width={10} height={9} fill="var(--sc-face)" />
      ))}
    </g>
  )
  return (
    <g>
      <rect x={x0} y={top - 12} width={x1 - x0} height={12} fill="var(--sc-face)" />
      {Array.from({ length: 13 }, (_, c) => (
        <rect
          key={c}
          x={x0 + 4 + c * 29}
          y={top - 22}
          width={16}
          height={10}
          fill="var(--sc-face)"
        />
      ))}
      {wall(x1, 34, top - 22)}
      <rect x={x1 + 15} y={top - 62} width={4} height={32} fill={STEEL} />
      <rect x={x1 + 19} y={top - 62} width={24} height={14} fill="#fa7904" />
    </g>
  )
}

/** Self-hosted: the otter's own hut, its server's lights blinking. */
function Hut({ lit }: { lit: boolean }) {
  const [x, y] = [470, GROUND - 84]
  return (
    <g>
      <rect x={x} y={y + 14} width={112} height={70} fill="var(--sc-body)" />
      <rect x={x + 6} y={y + 20} width={100} height={64} fill="#1d1d26" />
      <rect x={x - 8} y={y + 6} width={128} height={10} fill="#8a5530" />
      <rect x={x + 8} y={y - 2} width={96} height={8} fill="#8a5530" />
      <rect x={x + 26} y={y - 10} width={60} height={8} fill="#5f3519" />
      <rect x={x + 12} y={y + 26} width={36} height={58} fill="#3a3a46" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={x + 16} y={y + 32 + r * 16} width={28} height={11} fill="#0d0d12" />
          <rect
            x={x + 20}
            y={y + 35 + r * 16}
            width={4}
            height={4}
            fill={r % 2 ? '#c6f24e' : '#fa7904'}
            className={lit ? 'sc-blink' : undefined}
          />
          <rect x={x + 28} y={y + 36 + r * 16} width={12} height={2} fill="#8a8f9c" />
        </g>
      ))}
    </g>
  )
}

/** The lift's shaft, up the side of the castle. */
function Shaft() {
  const top = GROUND - CASTLE.storey * 4 - 12
  return (
    <g>
      <rect x={LIFT - 28} y={top} width={58} height={GROUND - top} fill="#0d0d12" opacity={0.55} />
      {[LIFT - 30, LIFT + 26].map((x) => (
        <g key={x}>
          <rect x={x - 2} y={top} width={8} height={GROUND - top} fill={LINE} />
          <rect x={x} y={top} width={4} height={GROUND - top} fill={STEEL} />
        </g>
      ))}
      <rect x={LIFT - 34} y={top - 8} width={68} height={10} fill={LINE} />
      <rect x={LIFT - 31} y={top - 5} width={62} height={4} fill={STEEL} />
    </g>
  )
}

export default function LevelsScene({ locale, label }: { locale: Locale; label: string }) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const [picked, setPicked] = useState({ i: 0, from: 0, times: 0, tick: 0 })
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(3800 + (picked.times % 2), !way.playing)
  const stops = m.levels.length
  const since = tick - picked.tick
  const at = (picked.i + since) % stops
  const from = since ? (at + stops - 1) % stops : picked.from
  const turn = `${picked.times}-${tick}`
  const [landed, setLanded] = useState('0-0')
  const here = landed === turn

  const line = (i: number) => {
    const s = m.say[i]
    return typeof s === 'function' ? s(n.usd(0)) : s
  }
  const go = (i: number) => {
    setPicked((p) => ({ i, from: at, times: p.times + 1, tick }))
    setStatus(line(i))
  }

  // Along the ground between the hut and the lift, and up or down in it.
  const spot = (i: number): [number, number] => [i ? LIFT : HUT, floorY(i)]
  const path: [number, number][] = [spot(from), [LIFT, floorY(from)], [LIFT, floorY(at)], spot(at)]
  const far = Math.abs(floorY(from) - floorY(at)) + (from && at ? 0 : LIFT - HUT)
  const otter = (
    <g>
      <rect x={-24} y={-6} width={48} height={8} fill={LINE} />
      <rect x={-21} y={-4} width={42} height={4} fill="#fa7904" />
      <SpriteG name={at === stops - 1 && here ? 'flag' : 'otter'} x={0} y={-6} px={3} />
    </g>
  )

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => go((at + 1) % stops)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <PricingGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: 456, y: 20, w: 620, h: GROUND - 20 }}
          />
        )
      }
      controls={m.levels.map((name, i) => (
        <Btn key={i} onClick={() => go(i)} pressed={at === i} tone={SAYS[i]}>
          {name}
        </Btn>
      ))}
    >
      <Walls />
      {TONES.map((_, i) => (
        <Floor
          key={i}
          i={i}
          name={m.levels[i + 1]}
          tracks={TRACKS[i] ? m.tracks(n.compact(TRACKS[i])) : ''}
          lit={here && at === i + 1}
        />
      ))}
      <Hut lit={at === 0} />
      <Shaft />
      {here ? (
        <g transform={`translate(${spot(at).join(' ')})`}>{otter}</g>
      ) : (
        <Mover key={turn} path={path} ms={300 + far * 3} onDone={() => setLanded(turn)}>
          {otter}
        </Mover>
      )}
      {here && at === stops - 1 ? <Fireworks key={turn} /> : null}

      <Panel x={464} y={140} w={122} h={48} logo>
        <T x={525} y={171} size={way.near ? 21 : 19} fill="#fa7904" anchor="middle" weight={700}>
          {m.play}
        </T>
      </Panel>

      {/* Side extras: a pup watching from the far left, a lantern on the right. */}
      <SpriteG name="pup" x={330} y={GROUND} px={4} />
      <SpriteG name="lantern" x={1180} y={GROUND} px={4} flip />

      <Bubble
        key={`say-${turn}`}
        x={at ? LIFT : HUT}
        y={GROUND + 2}
        text={line(at)}
        tone={SAYS[at]}
        below
      />
    </Stage>
  )
}
