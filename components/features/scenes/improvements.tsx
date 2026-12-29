'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { TANK } from 'lib/improvements-game'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/improvements'
import { numbers } from 'lib/i18n/numbers'
import { Door, useDoor } from './game-door'
import { Btn, Bubble, GROUND, Panel, Stage, T, textWidth, useStage, useTick } from './kit'
import { CREAM, GOLD, LINE, ORANGE, STEEL } from './paint'
import { CRADLE, crack, FEET, goldAt, PLATE, RAIL, spray, TANK_BACK, TANK_FRONT } from './tank'
import { Squares } from './squares'
import type { SceneProps } from '.'

// The game behind the tank: fetched when someone heads for it, never with the page.
const loadGame = () => import('./improvements-game')
const ImprovementsGame = dynamic(loadGame, { ssr: false })

const COPY = words('improvements', en)

/*
 * Improvements: the AI budget is a tank of gold, and each bit of waste is a
 * leak in it, signed with what it costs a month. The otter patches the
 * costliest first, as the list beside it is ranked. The tank is also a door,
 * into Leak Patrol (improvements-game.tsx).
 */

/** Costliest first, by the waste's index in the words. */
const LEAKS = [
  { kind: 2, cost: 150, x: 834, y: 168, s: 1.25 },
  { kind: 0, cost: 112, x: 650, y: 140, s: 1.05 },
  { kind: 1, cost: 86, x: 742, y: 222, s: 0.85 },
  { kind: 4, cost: 54, x: 566, y: 218, s: 0.7 },
]
const LIST = { x: 962, y: 22, w: 180, row: 41 }

export default function ImprovementsScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const names = m.waste(n)
  const [picked, setPicked] = useState({ i: 0, tick: 0 })
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(3200, !way.playing)
  const at = (picked.i + tick - picked.tick) % LEAKS.length
  const now = LEAKS[at]
  const month = (v: number) => n.per(n.usd(v), 'mo')
  // Those before it are patched already: the tank fills as the list gets shorter.
  const saved = LEAKS.slice(0, at + 1).reduce((sum, l) => sum + l.cost, 0)

  const pick = (i: number) => {
    setPicked({ i, tick })
    setStatus(m.fixed(names[LEAKS[i].kind], n.usd(LEAKS[i].cost)))
  }

  return (
    <Stage
      label={label}
      status={status}
      onTap={() => pick((at + 1) % LEAKS.length)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <ImprovementsGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: TANK.x0 - 30, y: -10, w: 664, h: GROUND + 10 }}
          />
        )
      }
      controls={LEAKS.map((l, i) => (
        <Btn key={i} onClick={() => pick(i)} pressed={at === i} tone={i === 0 ? 'orange' : 'white'}>
          {m.fix(names[l.kind])}
        </Btn>
      ))}
    >
      <Squares of={TANK_BACK} />
      <Squares of={goldAt(0.86)} />
      {LEAKS.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y})`}>
          <Squares of={crack(l.s)} />
          <g className={i % 2 ? 'sc-blink' : undefined}>
            <Squares of={spray(0.3 + i, l.s, i)} />
          </g>
          {i < at ? (
            <Squares of={PLATE} />
          ) : i === at ? (
            <g key={tick} className="sc-join" style={{ animationDelay: '0.7s' }}>
              <Squares of={PLATE} />
            </g>
          ) : (
            <Tag text={n.usd(l.cost)} />
          )}
        </g>
      ))}
      <Squares of={TANK_FRONT} />

      {/* The cradle runs along the rail; its ropes show only under it. */}
      <clipPath id="tank-ropes">
        <rect x={TANK.x0 - 60} y={RAIL} width={600} height={GROUND} />
      </clipPath>
      <g clipPath="url(#tank-ropes)">
        <g className="sc-ease" style={{ transform: `translate(${now.x}px, ${now.y}px)` }}>
          {[-62, -12].map((x) => (
            <g key={x}>
              <rect x={x - 1} y={-240} width={5} height={268} fill={LINE} />
              <rect x={x} y={-240} width={3} height={268} fill={CREAM} />
            </g>
          ))}
          <SpriteG name="otter" {...FEET} px={3} />
          <Squares of={CRADLE} />
          <g key={tick} className="rv-hop">
            <rect x={-26} y={-6} width={26} height={9} fill={LINE} />
            <rect x={-24} y={-4} width={24} height={5} fill="#a8713f" />
            <rect x={-8} y={-19} width={20} height={34} fill={LINE} />
            <rect x={-5} y={-16} width={14} height={28} fill={STEEL} />
          </g>
        </g>
      </g>
      <rect x={TANK.x0 - 30} y={RAIL} width={TANK.x1 - TANK.x0 + 60} height={10} fill={LINE} />
      <rect x={TANK.x0 - 27} y={RAIL + 3} width={TANK.x1 - TANK.x0 + 54} height={4} fill={STEEL} />

      <List
        title={m.saved}
        total={month(saved)}
        rows={LEAKS.map((l) => ({ name: names[l.kind], cost: month(l.cost) }))}
        at={at}
      />
      <Panel x={LIST.x} y={246} w={LIST.w} h={42} logo>
        <T
          x={LIST.x + LIST.w / 2}
          y={274}
          size={way.near ? 22 : 20}
          fill={ORANGE}
          anchor="middle"
          weight={700}
        >
          {m.play}
        </T>
      </Panel>

      <SpriteG name="bot" x={330} y={GROUND} px={4} />
      <SpriteG name="pup" x={400} y={GROUND} px={4} />
      <Bubble
        key={`say-${tick}-${at}`}
        x={now.x}
        y={GROUND + 2}
        text={m.said(names[now.kind], month(now.cost))}
        tone="lime"
        below
      />
    </Stage>
  )
}

/** What a leak costs, over it. */
function Tag({ text }: { text: string }) {
  const { k } = useStage()
  const size = k > 1 ? 20 : 15
  const w = textWidth(text, size) + 8
  return (
    <>
      <rect x={-w / 2 - 3} y={-29 - size} width={w + 6} height={size + 11} fill={LINE} />
      <rect x={-w / 2} y={-26 - size} width={w} height={size + 5} fill={ORANGE} />
      <T x={0} y={-26} size={size} anchor="middle" fill={LINE} weight={700}>
        {text}
      </T>
    </>
  )
}

/** The findings, ranked by what they cost; those done are ticked and dimmed. */
function List({
  title,
  total,
  rows,
  at,
}: {
  title: string
  total: string
  rows: { name: string; cost: string }[]
  at: number
}) {
  const { k } = useStage()
  const { x, y, w, row } = LIST
  return (
    <Panel x={x} y={y} w={w} h={48 + row * rows.length} logo>
      <T x={x + 14} y={y + 22} size={k > 1 ? 14 : 11} fill="#b0aaa0">
        {title}
      </T>
      <T x={x + 14} y={y + 40} size={k > 1 ? 18 : 15} fill="#c6f24e">
        {total}
      </T>
      {rows.map(({ name, cost }, i) => {
        const top = y + 48 + i * row
        return (
          <g key={i} opacity={i < at ? 0.5 : 1} className="sc-fade">
            {i === at ? (
              <rect x={x + 6} y={top} width={w - 12} height={row - 2} fill="#2a2a33" />
            ) : null}
            <T x={x + 14} y={top + 16} size={k > 1 ? 14 : 12}>
              {name}
            </T>
            <T x={x + 14} y={top + 32} size={k > 1 ? 14 : 12} fill={i > at ? ORANGE : GOLD}>
              {i > at ? cost : `✓ ${cost}`}
            </T>
          </g>
        )
      })}
    </Panel>
  )
}
