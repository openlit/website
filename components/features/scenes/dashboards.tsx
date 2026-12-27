'use client'

import dynamic from 'next/dynamic'
import { memo, useMemo, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/dashboards'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { CART, SEAT } from './cart'
import { Door, useDoor } from './game-door'
import { Btn, Bubble, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import { LINE, STEEL } from './paint'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the coaster: fetched when someone heads for it, never with the page.
const loadGame = () => import('./bumper-game')
const BumperGame = dynamic(loadGame, { ssr: false })

const COPY = words('dashboards', en)

type Copy = (typeof COPY)['en']

/*
 * Dashboards: a fairground built out of charts. The towers are spend by
 * agent, the big wheel is spend by model, and the roller coaster runs along
 * tokens a day. Picking an agent rebuilds all three at once. The coaster is
 * also a door: click it to play Bumper Cars (bumper-game.tsx).
 */

/** Spend by agent, tallest first; a filter leaves one lit and dims the rest. */
const AGENTS = [
  { name: 'support', spend: 512 },
  { name: 'checkout', spend: 401 },
  { name: 'search', spend: 236 },
  { name: 'triage', spend: 135 },
]
const MODELS = [
  { name: 'gpt-5', fill: '#7c8cff' },
  { name: 'sonnet', fill: '#fa7904' },
  { name: 'haiku', fill: '#3fbf8f' },
]
const DATA = [
  {
    spend: 1284,
    delta: -4,
    tokens: [12, 17, 11, 16, 20, 13, 18, 15, 22, 16, 21, 14, 19, 12],
    models: [46, 38, 16],
  },
  {
    spend: 512,
    delta: -12,
    tokens: [6, 12, 7, 9, 13, 8, 11, 7, 9, 12, 6, 10, 7, 5],
    models: [20, 70, 10],
  },
  {
    spend: 401,
    delta: 18,
    tokens: [4, 7, 5, 9, 6, 11, 8, 13, 10, 15, 12, 18, 15, 21],
    models: [62, 8, 30],
  },
]
/** A place round a circle, rounded: a server and a browser differ in the last digits. */
const round = (n: number, of: number, r: number) => {
  const a = (n / of) * Math.PI * 2
  return [Math.cos(a) * r, Math.sin(a) * r].map((v) => Math.round(v * 10) / 10)
}
const TOWER = { x: 474, gap: 55, w: 45, h: 164 }
const WHEEL = { x: 798, y: 170, r: 86 }
const BLOCKS = 44
const CABINS = 8
const TRACK = '#c6f24e'
const AREA = 'rgba(63, 191, 143, 0.3)'
/** The coaster: from the ground, over fourteen days, back to the ground. */
const RIDE = { x: 906, day: 35, top: 22, h: 186 }

/** The track's line, as points close enough together to look smooth. */
function trackOf(tokens: readonly number[]) {
  const days = [0, ...tokens, 0].map((v, i) => ({
    x: RIDE.x + i * RIDE.day,
    y: GROUND - 14 - (v / RIDE.top) * RIDE.h,
  }))
  const line: [number, number][] = []
  days.slice(1).forEach((b, i) => {
    const a = days[i]
    for (let k = 0; k < 5; k++) {
      const u = k / 5
      const y = a.y + ((b.y - a.y) * (1 - Math.cos(u * Math.PI))) / 2
      line.push([a.x + u * RIDE.day, Math.round(y)])
    }
  })
  const end = days[days.length - 1]
  line.push([end.x, end.y])
  return { days, line, d: `M${line.map((p) => p.join(' ')).join('L')}` }
}

/** One agent's spend as a tower. */
function Tower({ i, lit, label }: { i: number; lit: boolean; label: string }) {
  const { k } = useStage()
  const x = TOWER.x + i * TOWER.gap
  const { name, spend } = AGENTS[i]
  const h = Math.round((TOWER.h * spend) / AGENTS[0].spend)
  const floors = Math.floor((h - 22) / 18)
  const fill = i === 0 ? '#fa7904' : '#7c8cff'
  return (
    <g>
      <g className="sc-tint" opacity={lit ? 1 : 0.3}>
        <rect x={x - 3} y={GROUND - h - 3} width={TOWER.w + 6} height={h + 3} fill={LINE} />
        <rect x={x} y={GROUND - h} width={TOWER.w} height={h} fill={fill} />
        <rect
          x={x}
          y={GROUND - h}
          width={TOWER.w}
          height={8}
          fill={i === 0 ? '#ff9d2e' : '#aab4ff'}
        />
        {Array.from({ length: floors * 3 }, (_, w) => (
          <rect
            key={w}
            x={x + 7 + (w % 3) * 12}
            y={GROUND - h + 18 + Math.floor(w / 3) * 18}
            width={7}
            height={9}
            fill={(w * 7 + i * 5) % 4 ? '#ffe8a8' : LINE}
            opacity={(w * 7 + i * 5) % 4 ? 0.9 : 0.35}
          />
        ))}
        <T
          x={x + TOWER.w / 2}
          y={GROUND - h - 10}
          size={k > 1 ? 17 : 12}
          anchor="middle"
          fill="var(--shell-foreground)"
          weight={700}
        >
          {label}
        </T>
      </g>
      <T
        x={x + TOWER.w / 2}
        // Two rows, so the names clear each other on phones.
        y={GROUND + 28 + (i % 2) * (k > 1 ? 19 : 14)}
        size={k > 1 ? 15 : 11}
        fill="#f6f2ea"
        anchor="middle"
        opacity={lit ? 1 : 0.5}
      >
        {name}
      </T>
    </g>
  )
}

/** Spend by model as the big wheel: its rim is the donut, its middle the largest share. */
function Wheel({ shares, n, label }: { shares: readonly number[]; n: Numbers; label: string }) {
  const { k } = useStage()
  const { x, y, r } = WHEEL
  const of = (i: number) => {
    let left = ((i + 0.5) / BLOCKS) * 100
    return Math.max(
      0,
      shares.findIndex((s) => (left -= s) < 0)
    )
  }
  const most = shares.indexOf(Math.max(...shares))
  return (
    <g>
      <path
        d={`M${x} ${y}L${x - 52} ${GROUND}M${x} ${y}L${x + 52} ${GROUND}`}
        stroke={LINE}
        strokeWidth={13}
      />
      <path
        d={`M${x} ${y}L${x - 52} ${GROUND}M${x} ${y}L${x + 52} ${GROUND}`}
        stroke={STEEL}
        strokeWidth={7}
      />
      <g transform={`translate(${x} ${y})`}>
        <g className="sc-wheel">
          {Array.from({ length: CABINS / 2 }, (_, i) => {
            const [cx, cy] = round(i, CABINS, r)
            return <path key={i} d={`M${-cx} ${-cy}L${cx} ${cy}`} stroke={STEEL} strokeWidth={3} />
          })}
          <circle r={r} fill="none" stroke={LINE} strokeWidth={21} />
          {Array.from({ length: BLOCKS }, (_, i) => (
            <rect
              key={i}
              x={r - 7.5}
              y={-5.6}
              width={15}
              height={11.2}
              transform={`rotate(${(((i + 0.5) / BLOCKS) * 360 - 90).toFixed(2)})`}
              fill={MODELS[of(i)].fill}
              className="sc-tint"
            />
          ))}
          {Array.from({ length: CABINS }, (_, i) => {
            const [cx, cy] = round(i + 0.5, CABINS, r)
            return (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                {/* Cabins hang straight however the wheel turns. */}
                <g className="sc-wheel sc-wheel-back">
                  <rect x={-12} y={-3} width={24} height={23} fill={LINE} />
                  <rect x={-9} y={0} width={18} height={17} fill="#f6f2ea" />
                  <rect x={-9} y={0} width={18} height={5} fill="#ffd166" />
                  <rect x={-5} y={7} width={10} height={6} fill="#7c8cff" />
                </g>
              </g>
            )
          })}
        </g>
        <circle r={k > 1 ? 40 : 33} fill={LINE} />
        <circle r={k > 1 ? 36 : 29} fill="#2a2a33" />
        <T x={0} y={2} size={k > 1 ? 22 : 17} anchor="middle" weight={700}>
          {n.pct(shares[most] / 100)}
        </T>
        <T x={0} y={18} size={k > 1 ? 13 : 10} anchor="middle" fill={MODELS[most].fill}>
          {MODELS[most].name}
        </T>
      </g>
      {/* No room for it on phones, where the bubble is. */}
      {k > 1 ? null : (
        <T x={x} y={GROUND + 28} size={11} fill="#f6f2ea" anchor="middle">
          {label}
        </T>
      )}
    </g>
  )
}

/** Tokens a day as the coaster, the otter riding along it. */
const Coaster = memo(function Coaster({ tokens }: { tokens: readonly number[] }) {
  const { days, line, d } = useMemo(() => trackOf(tokens), [tokens])
  const [trip, setTrip] = useState(0)
  const back = useMemo(() => () => setTrip((v) => v + 1), [])
  return (
    <g>
      <path d={`${d}V${GROUND}H${RIDE.x}Z`} fill={AREA} />
      {days.slice(1, -1).map((p) => (
        <g key={p.x}>
          <rect x={p.x - 3} y={p.y} width={6} height={GROUND - p.y} fill={LINE} />
          <rect x={p.x - 1.5} y={p.y} width={3} height={GROUND - p.y} fill={STEEL} />
        </g>
      ))}
      <path d={d} fill="none" stroke={LINE} strokeWidth={11} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={TRACK} strokeWidth={5} strokeLinejoin="round" />
      <Mover key={trip} path={line} ms={9000} delay={500} onDone={back}>
        <g transform="translate(0 -4) scale(0.86)">
          <SpriteG name="otter" x={0} y={SEAT} px={3} />
          <Squares of={CART} />
        </g>
      </Mover>
    </g>
  )
})

/** A sign on two legs: a line of small words and a big one, or the way into the game. */
function Billboard({
  x,
  w,
  small,
  big,
  side,
  tone,
  play = '',
}: {
  x: number
  w: number
  small: string
  big: string
  side?: string
  tone?: string
  play?: string
}) {
  const { k } = useStage()
  const f = k > 1 ? 1.25 : 1
  return (
    <g>
      <Panel x={x} y={10} w={w} h={66} logo>
        {play ? (
          <T x={x + w / 2} y={51} size={22 * f} fill="#fa7904" anchor="middle" weight={700}>
            {play}
          </T>
        ) : (
          <>
            <T x={x + 14} y={32} size={11 * f} fill="#b0aaa0">
              {small}
            </T>
            <T x={x + 14} y={62} size={24 * f} weight={700}>
              {big}
            </T>
            {side ? (
              <T x={x + w - 14} y={61} size={11 * f} fill={tone} anchor="end">
                {side}
              </T>
            ) : null}
          </>
        )}
      </Panel>
    </g>
  )
}

export default function DashboardsScene({ locale, label }: SceneProps) {
  const m: Copy = COPY[locale]
  const n = numbers(locale)
  const [picked, setPicked] = useState({ base: 0, times: 0, tick: 0 })
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  // Left alone it goes through the agents; a pick changes the wait, which starts it afresh.
  const tick = useTick(4600 + (picked.times % 2), !way.playing)
  const filter = (picked.base + tick - picked.tick) % DATA.length
  const d = DATA[filter]
  const up = d.delta > 0
  const pct = n.pct(Math.abs(d.delta) / 100)

  const pick = (i: number) => {
    const to = DATA[i]
    setPicked((p) => ({ base: i, times: p.times + 1, tick }))
    setStatus(
      m.showing(m.filters[i], n.usd(to.spend), to.delta > 0, n.pct(Math.abs(to.delta) / 100))
    )
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => pick((filter + 1) % DATA.length)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <BumperGame locale={locale} onExit={way.leave} />
        ) : (
          // Over the coaster and its sign.
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: 912, y: 6, w: 520, h: GROUND - 6 }}
          />
        )
      }
      controls={m.filters.map((name, i) => (
        <Btn key={name} onClick={() => pick(i)} pressed={filter === i} tone="lime">
          {name}
        </Btn>
      ))}
    >
      {/* Bunting from the towers to the wheel and on to the coaster. */}
      {Array.from({ length: 26 }, (_, i) => {
        const u = i / 25
        const sag = Math.sin(((u * 2) % 1) * Math.PI) * 16
        return (
          <rect
            key={i}
            x={232 + i * 9}
            y={150 + sag}
            width={6}
            height={9}
            fill={MODELS[i % 3].fill}
          />
        )
      })}
      <rect x={226} y={140} width={6} height={GROUND - 140} fill={STEEL} />
      <rect x={462} y={150} width={6} height={GROUND - 150} fill={STEEL} />

      {/* A tent for the crowd, off to the left. */}
      <rect x={280} y={GROUND - 56} width={130} height={56} fill={LINE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={284 + i * 24.4}
          y={GROUND - 52}
          width={24.4}
          height={52}
          fill={i % 2 ? '#f6f2ea' : '#fa7904'}
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={268 + i * 20}
          y={GROUND - 66 - i * 12}
          width={154 - i * 40}
          height={12}
          fill={i % 2 ? '#ff9d2e' : '#b4530a'}
        />
      ))}
      <rect x={330} y={GROUND - 32} width={30} height={32} fill={LINE} />

      {AGENTS.map(({ name, spend }, i) => (
        <Tower key={name} i={i} lit={!filter || filter === i + 1} label={n.usd(spend)} />
      ))}
      <Wheel shares={d.models} n={n} label={m.byModel} />
      <Coaster key={`ride-${filter}`} tokens={d.tokens} />

      <Billboard
        x={466}
        w={222}
        small={m.spend(n.days(7))}
        big={n.usd(d.spend)}
        side={`${up ? '▲' : '▼'} ${pct}`}
        tone={up ? '#ff5a4c' : TRACK}
      />
      {/* The coaster's sign says what it does when you head for it, and now and then by itself. */}
      <Billboard
        x={924}
        w={214}
        small={m.tokens(n.days(14))}
        big={n.compact(Math.max(...d.tokens) * 1e6)}
        play={way.near || tick % 3 === 1 ? m.play : ''}
      />

      <SpriteG name="pup" x={1056} y={GROUND} px={4} />
      <Bubble
        key={`say-${filter}`}
        x={1056}
        y={GROUND + 2}
        text={m.says[filter](pct)}
        tone="lime"
        below
      />
    </Stage>
  )
}
