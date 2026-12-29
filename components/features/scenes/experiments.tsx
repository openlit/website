'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/experiments'
import { numbers } from 'lib/i18n/numbers'
import { Door, useDoor } from './game-door'
import { Btn, Bubble, GROUND, Mover, Panel, rand, Stage, T, useStage, useTick } from './kit'
import { BLUE, CREAM, GOLD, GREEN, LINE, ORANGE, RED } from './paint'
import { COLORS, DIRT, DIRT_LOW, gateAt, kartOf, seatOf } from './race'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the hill: fetched when someone heads for it, never with the page.
const loadGame = () => import('./experiments-game')
const ExperimentsGame = dynamic(loadGame, { ssr: false })

const COPY = words('experiments', en)

/*
 * Experiments: four models race up a hill made of a pinned dataset: an easy
 * stretch, a middling one, a steep one. Who gets there first is luck; who wins
 * is the best quality for the money, on the board above, and the gate on top
 * is CI, checking the winner against the baseline. The other version of the
 * dataset changes the results with it. The hill is also a door, into Model
 * Race (experiments-game.tsx).
 */

const MODELS = [
  { name: 'Sonnet', size: 2, color: ORANGE },
  { name: 'GPT mini', size: 1, color: GREEN },
  { name: 'Flash', size: 0, color: BLUE },
  { name: 'Haiku', size: 0, color: GOLD },
]
type Version = 1 | 2
// Quality (%) and cost ($) per model, on each dataset version.
const RESULTS: Record<Version, { q: number; c: number }[]> = {
  1: [
    { q: 96, c: 2.1 },
    { q: 92, c: 0.55 },
    { q: 86, c: 0.38 },
    { q: 94, c: 0.4 },
  ],
  2: [
    { q: 93, c: 2.3 },
    { q: 89, c: 0.6 },
    { q: 88, c: 0.34 },
    { q: 87, c: 0.42 },
  ],
}
const BASELINE = 90
const winnerOf = (v: Version) => {
  const r = RESULTS[v]
  return r.reduce((b, x, i) => (x.q / x.c > r[b].q / r[b].c ? i : b), 0)
}

/** The hill: where each stretch begins, and how high it is there. */
const HILL = [
  { x: 300, y: 291 },
  { x: 520, y: 276 },
  { x: 700, y: 262 },
  { x: 900, y: 208 },
  { x: 1250, y: 208 },
]
const TOP = HILL[3].y
const COLUMN = 6
const COLUMNS = Array.from({ length: (HILL[4].x - HILL[0].x) / COLUMN }, (_, i) => {
  const x = HILL[0].x + i * COLUMN
  const k = Math.min(
    3,
    HILL.findLastIndex((h) => x >= h.x)
  )
  const [a, b] = [HILL[k], HILL[k + 1]]
  const y = Math.round((a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x)) / 3) * 3
  return { x, y, fill: k < 3 ? COLORS[k] : '#8f93a3', light: Math.floor(x / 48) % 2 > 0 }
})
const GATE = 904
const BOARD = { x: 972, y: 10, w: 178, row: 27 }
/** Milliseconds a race and its results are up. */
const TURN_MS = 6400

const ROAD = (
  <g>
    {COLUMNS.map(({ x, y, fill, light }) => (
      <g key={x}>
        <rect x={x} y={y - 3} width={COLUMN} height={GROUND - y + 3} fill={LINE} />
        <rect x={x} y={y} width={COLUMN} height={10} fill={fill} />
        {light ? <rect x={x} y={y} width={COLUMN} height={10} fill="#fff" opacity={0.3} /> : null}
        <rect x={x} y={y + 13} width={COLUMN} height={Math.max(0, GROUND - y - 13)} fill={DIRT} />
        <rect
          x={x}
          y={y + 40}
          width={COLUMN}
          height={Math.max(0, GROUND - y - 40)}
          fill={DIRT_LOW}
        />
      </g>
    ))}
    <rect x={HILL[4].x} y={TOP - 3} width={3} height={GROUND - TOP + 3} fill={LINE} />
  </g>
)
const KARTS = MODELS.map((o) => (
  <g key={o.name}>
    <SpriteG name="bot" x={0} y={-seatOf(o.size) + 14} px={3} />
    <Squares of={kartOf(o.size, o.color)} />
  </g>
))

/** What a race comes to: each model's quality and cost, the winner lit. */
function Results({ title, rows }: { title: string; rows: Row[] }) {
  const { k } = useStage()
  const { x, y, w, row } = BOARD
  return (
    <Panel x={x} y={y} w={w} h={32 + row * rows.length} logo>
      <T x={x + 12} y={y + 21} size={k > 1 ? 12 : 11} fill="#b0aaa0">
        {title}
      </T>
      {rows.map((r, i) => {
        const at = y + 46 + i * row
        return (
          <g key={r.name}>
            {r.won ? (
              <rect x={x + 6} y={at - 17} width={w - 12} height={row - 2} fill="#2a2a33" />
            ) : null}
            <rect x={x + 12} y={at - 10} width={9} height={11} fill={MODELS[i].color} />
            <T x={x + 27} y={at} size={k > 1 ? 14 : 12} fill={r.won ? GOLD : CREAM}>
              {r.name}
            </T>
            {/* On phones the name needs the room. */}
            {k > 1 ? null : (
              <T x={x + w - 46} y={at} size={11} anchor="end" fill="#b0aaa0">
                {r.cost}
              </T>
            )}
            <T x={x + w - 12} y={at} size={k > 1 ? 14 : 12} anchor="end" fill={r.ok ? GREEN : RED}>
              {r.quality}
            </T>
          </g>
        )
      })}
    </Panel>
  )
}
type Row = { name: string; cost: string; quality: string; ok: boolean; won: boolean }

export default function ExperimentsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const [picked, setPicked] = useState(0)
  // Left alone, the versions take turns.
  const [pinned, setPinned] = useState<Version | null>(null)
  const [home, setHome] = useState({ race: 0, n: 0 })
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(TURN_MS + (picked % 2), !way.playing)
  const race = picked + tick
  const v = pinned ?? (race % 2 ? 2 : 1)
  const win = winnerOf(v)
  const ci = RESULTS[v][win].q >= BASELINE
  const over = home.race === race && home.n === MODELS.length

  // Who's how fast this time, and so where each one parks.
  const times = MODELS.map((_, i) => 2000 + Math.round(rand(race * 7 + i * 13 + 1) * 1500))
  const rank = times.map((t) => times.filter((o) => o < t).length)

  const line = (of: Version) => {
    const i = winnerOf(of)
    const { q, c } = RESULTS[of][i]
    return m.wins(MODELS[i].name, n.pct(q / 100), n.usd(c, 2))
  }
  const run = (of: Version) => {
    setPicked(picked + 1)
    const ok = RESULTS[of][winnerOf(of)].q >= BASELINE
    setStatus(`${line(of)}. ${m.gate(ok, n.pct(BASELINE / 100))}`)
  }
  const pin = (of: Version) => {
    setPinned(of)
    setStatus(m.pin(of))
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => run(pinned ?? (race % 2 ? 1 : 2))}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <ExperimentsGame locale={locale} onExit={way.leave} />
        ) : (
          <Door way={way} label={m.playLabel} frame={f} at={{ x: 500, y: 0, w: 660, h: GROUND }} />
        )
      }
      controls={
        <>
          <Btn onClick={() => run(pinned ?? (race % 2 ? 1 : 2))} tone="orange">
            {m.race}
          </Btn>
          {([1, 2] as const).map((d) => (
            <Btn key={d} onClick={() => pin(d)} pressed={v === d} tone="blue">
              {m.dataset(d)}
            </Btn>
          ))}
        </>
      }
    >
      {ROAD}
      <Squares of={gateAt(GATE, TOP)} />
      <rect
        x={GATE - 38}
        y={TOP - 129}
        width={76}
        height={26}
        fill={over ? (ci ? GREEN : RED) : '#3a3a46'}
      />
      <T
        x={GATE}
        y={TOP - 110}
        size={over ? 14 : 18}
        anchor="middle"
        fill={over ? LINE : CREAM}
        weight={700}
      >
        {over ? (ci ? m.pass : m.fail) : m.ci}
      </T>

      {MODELS.map((o, i) => {
        const end = 1120 - rank[i] * 58
        return (
          <Mover
            key={`${race}-${o.name}`}
            path={[startOf(i), ...HILL.slice(1, 4).map(at), [end, TOP]]}
            ms={times[i]}
            delay={300}
            onDone={() => setHome((h) => ({ race, n: h.race === race ? h.n + 1 : 1 }))}
          >
            <g className={over && i === win ? 'rv-hop' : undefined}>{KARTS[i]}</g>
          </Mover>
        )
      })}

      <Results
        title={m.pinned(v)}
        rows={RESULTS[v].map((r, i) => ({
          name: MODELS[i].name,
          cost: over ? n.usd(r.c, 2) : '',
          quality: over ? n.pct(r.q / 100) : '…',
          ok: !over || r.q >= BASELINE,
          won: over && i === win,
        }))}
      />
      <Panel x={BOARD.x} y={232} w={BOARD.w} h={48} logo>
        <T
          x={BOARD.x + BOARD.w / 2}
          y={263}
          size={way.near ? 22 : 20}
          fill="#fa7904"
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>

      <SpriteG name="flag" x={1216} y={TOP - 3} px={4} flip />
      {over ? (
        <Bubble
          key={`say-${race}`}
          x={GATE - 90}
          y={GROUND + 2}
          text={line(v)}
          tone={ci ? 'lime' : 'orange'}
          below
        />
      ) : null}
    </Stage>
  )
}
const at = ({ x, y }: { x: number; y: number }): [number, number] => [x, y]
/** Where a kart waits: in a line on the first stretch. */
const startOf = (i: number): [number, number] => {
  const [a, b] = HILL
  const x = b.x - 8 - i * 62
  return [x, a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x)]
}
