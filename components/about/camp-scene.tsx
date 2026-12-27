'use client'

import dynamic from 'next/dynamic'
import { useId, useMemo, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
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
import { GOLD, GREEN, LINE, STEEL, type Part } from '@/components/features/scenes/paint'
import { runs, Squares } from '@/components/features/scenes/squares'
import { type Locale } from 'lib/i18n/config'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/camp-scene'
import { numbers } from 'lib/i18n/numbers'
import { BOAT, ROD, SWIMMERS, TIP } from './fish'

// The game under the water: fetched when someone heads for it, never with the page.
const loadGame = () => import('./about-game')
const AboutGame = dynamic(loadGame, { ssr: false })

/*
 * About's hero: the otters' camp by the river, cut open so you can see what
 * swims in it. The otter in the boat drops its line to one fish after
 * another, each an AI call: what it is, what it cost, what it was worth, then
 * the big glowing one, wasted spend. The river is also a door, into Gone
 * Fishing (about-game.tsx). Everything a phone must see sits between x 450
 * and 1150.
 */

const COPY = words('camp-scene', en)

const SURFACE = 140
/** The river, between its banks. */
const RIVER = { x0: 640, x1: 1190 }
const FISH = [
  { kind: 'call', x: 772, y: 206 },
  { kind: 'call', x: 872, y: 258 },
  { kind: 'call', x: 984, y: 200 },
  { kind: 'whale', x: 1096, y: 262 },
] as const
const TONES: Tone[] = ['blue', 'white', 'lime', 'orange']
const EDGE = 1600

const swimmer = (kind: keyof typeof SWIMMERS) => {
  const { grid, colors } = SWIMMERS[kind]
  const cell = 4.5
  return runs(grid, colors, cell, (-grid[0].length * cell) / 2, (-grid.length * cell) / 2)
}
const PICTURES = { call: swimmer('call'), whale: swimmer('whale') }

/** A pine, its foot at (x, y). */
function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-5} y={-16} width={10} height={16} fill="#5f3519" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-30 + i * 7} y={-30 - i * 20} width={60 - i * 14} height={14} fill="#1f5a40" />
          <rect x={-22 + i * 7} y={-38 - i * 20} width={44 - i * 14} height={10} fill="#1f5a40" />
          <rect x={-30 + i * 7} y={-30 - i * 20} width={24 - i * 5} height={5} fill="#2f7d58" />
        </g>
      ))}
      <rect x={-5} y={-86} width={10} height={14} fill="#2f7d58" />
    </g>
  )
}

/** The tent, open at the front, with a light on inside. */
const TENT: Part[] = [
  ...Array.from({ length: 11 }, (_, i): Part => {
    const half = 8 + i * 5
    return [510 - half - 3, SURFACE - 66 + i * 6, half * 2 + 6, 6, LINE]
  }),
  ...Array.from({ length: 10 }, (_, i): Part => {
    const half = 8 + i * 5
    return [510 - half, SURFACE - 60 + i * 6, half * 2, 6, i % 4 === 3 ? '#d95f00' : '#fa7904']
  }),
  ...Array.from({ length: 7 }, (_, i): Part => {
    const half = 3 + i * 2.5
    return [510 - half, SURFACE - 42 + i * 6, half * 2, 6, i > 3 ? '#ffd166' : '#5f3519']
  }),
  [508, SURFACE - 78, 4, 14, STEEL],
  [512, SURFACE - 78, 16, 8, GREEN],
]

/** Both banks, cut open: soil with grass on top, in steps down to the river. */
function Banks() {
  const soil = { fill: 'var(--rv-soil)' }
  const spots = { fill: 'var(--rv-soil-2)' }
  return (
    <g>
      {[0, 1].map((side) => {
        const at = (x: number, w: number) => (side ? RIVER.x1 + x : RIVER.x0 - x - w)
        return (
          <g key={side}>
            <rect x={at(0, EDGE)} y={SURFACE - 4} width={EDGE} height={GROUND * 2} style={soil} />
            <rect x={at(-16, 20)} y={SURFACE + 44} width={20} height={GROUND * 2} style={soil} />
            <rect x={at(-34, 20)} y={SURFACE + 104} width={20} height={GROUND * 2} style={soil} />
            <rect x={at(0, EDGE)} y={SURFACE - 4} width={EDGE} height={8} fill="#6f8f1f" />
            <rect x={at(0, EDGE)} y={SURFACE - 4} width={EDGE} height={3} fill="#a8cf3a" />
            {[30, 96, 178, 250, 330].map((x, i) => (
              <rect
                key={x}
                x={at(x, 14)}
                y={SURFACE + 30 + ((i * 47) % 120)}
                width={14}
                height={8}
                style={spots}
              />
            ))}
          </g>
        )
      })}
    </g>
  )
}

function Water() {
  return (
    <g>
      <rect
        x={RIVER.x0 - 4}
        y={SURFACE}
        width={RIVER.x1 - RIVER.x0 + 8}
        height={GROUND * 2}
        style={{ fill: 'var(--rv-water)' }}
      />
      <rect
        x={RIVER.x0}
        y={SURFACE}
        width={RIVER.x1 - RIVER.x0}
        height={4}
        style={{ fill: 'var(--rv-edge)' }}
      />
      {[
        [690, 250, 40],
        [780, 190, 56],
        [900, 290, 44],
        [1020, 178, 50],
        [1110, 226, 36],
      ].map(([x, y, w]) => (
        <rect
          key={x}
          x={x}
          y={y}
          width={w}
          height={3}
          style={{ fill: 'var(--rv-edge)' }}
          opacity={0.6}
        />
      ))}
    </g>
  )
}

/** What a caught fish turned out to be: its cost, its worth, or its waste. */
function Tag({ x, y, text, fill }: { x: number; y: number; text: string; fill: string }) {
  const { k } = useStage()
  const w = text.length * 9 * (k > 1 ? 1.35 : 1) + 20
  return (
    <g className="rv-pop">
      <Panel x={x - w / 2} y={y - 15} w={w} h={30} edge={fill}>
        <T x={x} y={y + 5} size={k > 1 ? 18 : 14} fill={fill} anchor="middle" weight={700}>
          {text}
        </T>
      </Panel>
    </g>
  )
}

export default function CampScene({ locale, label }: { locale: Locale; label: string }) {
  const m = COPY[locale]
  const n = useMemo(() => numbers(locale), [locale])
  const clip = useId()
  const [picked, setPicked] = useState({ i: 0, times: 0, tick: 0 })
  const [status, setStatus] = useState('')
  const [bitten, setBitten] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const tick = useTick(4200 + (picked.times % 2), !way.playing)
  const at = (picked.i + tick - picked.tick) % FISH.length
  const turn = `${picked.times}-${tick}`
  const here = bitten === turn
  const { x, y, kind } = FISH[at]
  const tags = ['', n.usd(0.02, 2), n.usdSigned(1.4, 2), n.usdSigned(-40)]

  const pick = (i: number) => {
    setPicked((p) => ({ i, times: p.times + 1, tick }))
    setStatus(m.say[i])
  }
  // The hook reaches the fish's mouth, which is at its left.
  const mouth = kind === 'whale' ? -44 : -25

  return (
    <Stage
      label={label}
      status={status}
      floor="none"
      onTap={() => pick((at + 1) % FISH.length)}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <AboutGame locale={locale} onExit={way.leave} />
        ) : (
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{ x: 456, y: 60, w: 740, h: GROUND - 30 }}
          />
        )
      }
      controls={m.say.map((line, i) => (
        <Btn key={i} onClick={() => pick(i)} pressed={at === i} tone={TONES[i]}>
          {line}
        </Btn>
      ))}
    >
      {[250, 330, 400].map((px, i) => (
        <Pine key={px} x={px} y={SURFACE - 2} s={1 + (i % 2) * 0.3} />
      ))}
      {[1250, 1330, 1392].map((px, i) => (
        <Pine key={px} x={px} y={SURFACE - 2} s={1.25 - (i % 2) * 0.3} />
      ))}
      <Water />
      <Banks />

      {/* The camp: a tent, a fire and the rest of the crew. */}
      <Squares of={TENT} />
      <rect x={578} y={SURFACE - 8} width={32} height={6} fill="#5f3519" />
      <rect x={582} y={SURFACE - 12} width={24} height={5} fill="#8a5530" />
      <g className="sc-blink">
        <rect x={586} y={SURFACE - 24} width={16} height={12} fill="#fa7904" />
        <rect x={590} y={SURFACE - 32} width={8} height={12} fill={GOLD} />
      </g>
      <SpriteG name="pup" x={626} y={SURFACE - 4} px={3} flip />
      <SpriteG name="laptop" x={450} y={SURFACE - 4} px={3} />

      {FISH.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y})`}>
          {f.kind === 'whale' ? (
            <g fill={GOLD} opacity={0.2}>
              <ellipse rx={66} ry={36} />
              <ellipse rx={52} ry={27} />
            </g>
          ) : null}
          <g key={here && at === i ? turn : 'free'} className={here && at === i ? 'sc-join' : ''}>
            <Squares of={PICTURES[f.kind]} />
          </g>
        </g>
      ))}

      {/* The boat goes over the next fish, then lets the line down to it. */}
      <g
        className="sc-ease"
        style={{ transform: `translate(${x + mouth - TIP.x}px, ${SURFACE}px)` }}
      >
        <clipPath id={clip}>
          <rect x={TIP.x - 20} y={TIP.y} width={40} height={400} />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <Mover
            key={turn}
            path={[
              [TIP.x, TIP.y + 24],
              [TIP.x, y - SURFACE],
            ]}
            ms={620}
            delay={800}
            onDone={() => setBitten(turn)}
          >
            <rect x={-1} y={-400} width={2} height={396} fill="#d9d4cb" />
            <rect x={-1} y={-4} width={3} height={9} fill={STEEL} />
            <rect x={-7} y={3} width={8} height={3} fill={STEEL} />
            <rect x={-7} y={-2} width={3} height={6} fill={STEEL} />
          </Mover>
        </g>
        <SpriteG name="otter" x={-4} y={-10} px={3} />
        <Squares of={ROD} />
        <Squares of={BOAT} />
      </g>
      {here && tags[at] ? (
        <Tag
          key={`tag-${turn}`}
          x={Math.min(x, 1096)}
          y={y - (kind === 'whale' ? 44 : 30)}
          text={tags[at]}
          fill={kind === 'whale' ? GOLD : at === 2 ? '#c6f24e' : '#a9d4ee'}
        />
      ) : null}
      <Bubble
        key={`say-${turn}`}
        x={x + mouth - TIP.x}
        y={SURFACE - 62}
        text={m.say[at]}
        tone={TONES[at]}
      />

      <Panel x={474} y={196} w={138} h={50} logo>
        <T x={543} y={228} size={way.near ? 23 : 21} fill="#fa7904" anchor="middle" weight={700}>
          {m.play}
        </T>
      </Panel>
    </Stage>
  )
}
