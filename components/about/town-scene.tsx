'use client'

import { useEffect, useRef, useState } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import {
  Btn,
  Bubble,
  GROUND,
  LOGO,
  Mover,
  sceneActive,
  Stage,
  useReducedMotion,
  type Tone,
} from '@/components/features/scenes/kit'
import { messages, type Locale } from 'lib/i18n/config'

/*
 * About's hero: the otters build OpenLIT's tower in a little night town. A
 * crane holds the next piece; each tap lowers it into place and the foreman
 * says what that floor is (see every call, what it costs, what it's worth),
 * then the roof goes on with the flag and the town lights up. The next tap
 * clears the lot and they start again. Everything a phone must see sits
 * between x 450 and 1150.
 */

const COPY = messages({
  en: {
    say: [
      'Floor one: see every AI call.',
      'Floor two: what each one costs.',
      'Floor three: what it’s worth.',
      'Topped out! Next: OpenLIT Cloud.',
      'Fresh lot. Build it again!',
    ],
    start: 'Tap to build!',
    build: 'Lower the next piece',
    again: 'Start again',
  },
  zh: {
    say: [
      '第一层：看清每次 AI 调用。',
      '第二层：每次花了多少。',
      '第三层：到底值多少。',
      '封顶！下一站：OpenLIT Cloud。',
      '清空场地，再盖一次！',
    ],
    start: '点一下，开工！',
    build: '放下下一块',
    again: '重新开始',
  },
})

const BX = 820
const BW = 184
const FLOOR = 52
const FLOORS = 3
const JIB_Y = 62
const HOOK_Y = 112
const FOREMAN = 1050
const TONES: Tone[] = ['lime', 'orange', 'blue', 'orange', 'white']
const BAND = ['#c6f24e', '#fa7904', '#7c8cff']

/** One floor of the tower, its top-left at (0, 0). */
function Floor({ k, lit }: { k: number; lit: boolean }) {
  return (
    <g>
      <rect x={0} y={0} width={BW} height={FLOOR} fill="var(--sc-face)" />
      <rect x={0} y={0} width={BW} height={4} fill={BAND[k]} />
      <rect x={0} y={FLOOR - 3} width={BW} height={3} fill="var(--sc-body)" />
      {[0, 1, 2, 3, 4].map((w) => (
        <rect
          key={w}
          x={14 + w * 34}
          y={15}
          width={20}
          height={24}
          fill={lit ? ((w + k) % 3 === 0 ? '#fa7904' : '#ffd166') : 'var(--sc-deep)'}
          className="sc-fade"
        />
      ))}
    </g>
  )
}

/** The roof: stepped, with the OpenLIT flag on top. */
function Roof() {
  return (
    <g>
      <rect x={-8} y={-10} width={BW + 16} height={10} fill="var(--sc-edge)" />
      <rect x={-8} y={-10} width={BW + 16} height={3} fill={LOGO.top} />
      <rect x={24} y={-22} width={BW - 48} height={12} fill="var(--sc-edge)" />
      <rect x={54} y={-32} width={BW - 108} height={10} fill="var(--sc-edge)" />
      <rect x={BW / 2 - 2} y={-80} width={4} height={48} fill="#8a8f9c" />
      <rect x={BW / 2 + 2} y={-80} width={30} height={10} fill={LOGO.top} />
      <rect x={BW / 2 + 2} y={-70} width={30} height={10} fill={LOGO.low} />
    </g>
  )
}

/** The piece waiting on the hook, or falling into place. */
function Piece({ n }: { n: number }) {
  return n < FLOORS ? <Floor k={n} lit={false} /> : <Roof />
}

function Crane() {
  const x = 600
  return (
    <g>
      {/* Tower: a lattice. */}
      <rect x={x} y={JIB_Y} width={24} height={GROUND - JIB_Y} fill="#3a2a10" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <rect x={x + 4} y={JIB_Y + 8 + i * 21} width={16} height={13} fill="var(--sc-deep)" />
          <rect x={x + 4} y={JIB_Y + 8 + i * 21} width={16} height={3} fill="#ffd166" />
        </g>
      ))}
      <rect x={x} y={JIB_Y} width={4} height={GROUND - JIB_Y} fill="#ffd166" />
      <rect x={x + 20} y={JIB_Y} width={4} height={GROUND - JIB_Y} fill="#ffd166" />
      {/* Cab and jib, a counterweight behind. */}
      <rect x={x - 6} y={JIB_Y - 30} width={36} height={22} fill="#ffd166" />
      <rect x={x + 2} y={JIB_Y - 24} width={14} height={10} fill="var(--sc-deep)" />
      <rect x={x - 70} y={JIB_Y - 8} width={BX - x + 150} height={8} fill="#ffd166" />
      <rect x={x - 70} y={JIB_Y - 8} width={BX - x + 150} height={2} fill="#fff1c2" />
      <rect x={x - 66} y={JIB_Y} width={34} height={22} fill="var(--sc-edge)" />
      {/* Trolley and cable over the tower's spot. */}
      <rect x={BX - 12} y={JIB_Y} width={24} height={8} fill="#8a8f9c" />
      <rect x={BX - 1} y={JIB_Y + 8} width={2} height={HOOK_Y - JIB_Y - 18} fill="#b0aaa0" />
      <rect x={BX - 8} y={HOOK_Y - 12} width={16} height={6} fill="#8a8f9c" />
    </g>
  )
}

/** Little houses at the edges of town, windows lit. */
function Houses() {
  const homes = [
    { x: 250, w: 90, h: 70 },
    { x: 360, w: 70, h: 96 },
    { x: 1190, w: 80, h: 84 },
    { x: 1290, w: 110, h: 64 },
  ]
  return (
    <g>
      {homes.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={GROUND - h.h} width={h.w} height={h.h} fill="var(--sc-body)" />
          <rect
            x={h.x - 6}
            y={GROUND - h.h - 8}
            width={h.w + 12}
            height={8}
            fill="var(--sc-face)"
          />
          {Array.from({ length: Math.floor(h.w / 26) }, (_, c) =>
            Array.from({ length: Math.floor((h.h - 16) / 26) }, (_, r) => (
              <rect
                key={`${c}-${r}`}
                x={h.x + 10 + c * 26}
                y={GROUND - h.h + 10 + r * 26}
                width={10}
                height={12}
                fill={(c + r + i) % 3 ? '#ffd166' : 'var(--sc-deep)'}
                opacity={0.85}
              />
            ))
          )}
        </g>
      ))}
    </g>
  )
}

/** Sparks over the finished tower. */
function Fireworks() {
  const sparks = [
    [-90, -150, '#ffd166'],
    [-30, -190, '#fa7904'],
    [40, -175, '#c6f24e'],
    [100, -140, '#7c8cff'],
  ] as const
  return (
    <g>
      {sparks.map(([dx, dy, c], i) => (
        <g key={i} className="sc-rise" style={{ animationDelay: `${i * 110}ms` }}>
          <rect x={BX + dx - 2} y={GROUND + dy - 8} width={4} height={16} fill={c} />
          <rect x={BX + dx - 8} y={GROUND + dy - 2} width={16} height={4} fill={c} />
          <rect x={BX + dx - 2} y={GROUND + dy - 2} width={4} height={4} fill="#fff" />
        </g>
      ))}
    </g>
  )
}

export default function TownScene({ locale, label }: { locale: Locale; label: string }) {
  const m = COPY[locale]
  const reduce = useReducedMotion()
  // Pieces in place (0 to FLOORS + 1), and the one being lowered.
  const [built, setBuilt] = useState(0)
  const [falling, setFalling] = useState<number | null>(null)
  const [said, setSaid] = useState<{ i: number; key: number } | null>(null)
  const [status, setStatus] = useState('')
  const touched = useRef(0)
  const done = built === FLOORS + 1

  const say = (i: number) => {
    setSaid({ i, key: Date.now() })
    setStatus(m.say[i])
  }

  const next = () => {
    if (falling !== null) return
    if (done) {
      setBuilt(0)
      say(4)
      return
    }
    setFalling(built)
  }

  const land = () => {
    if (falling === null) return
    setBuilt(falling + 1)
    say(falling)
    setFalling(null)
  }

  const nextRef = useRef(next)
  useEffect(() => {
    nextRef.current = next
  })
  // Builds on its own while nobody is playing.
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      if (!sceneActive() || Date.now() - touched.current < 7000) return
      nextRef.current()
    }, 3000)
    return () => window.clearInterval(id)
  }, [reduce])

  const user = () => {
    touched.current = Date.now()
    next()
  }

  const left = BX - BW / 2
  const slotY = (n: number) => GROUND - (Math.min(n, FLOORS) + (n < FLOORS ? 1 : 0)) * FLOOR
  const waiting = !done && falling === null ? built : null

  return (
    <Stage
      label={label}
      status={status}
      controls={
        <Btn onClick={user} disabled={falling !== null} tone="orange">
          {done ? m.again : m.build}
        </Btn>
      }
    >
      <Houses />
      <Crane />

      {/* The lot. */}
      <rect x={left - 20} y={GROUND - 4} width={BW + 40} height={4} fill="var(--sc-edge)" />

      {/* What's built so far. */}
      {Array.from({ length: Math.min(built, FLOORS) }, (_, k) => (
        <g key={k} transform={`translate(${left} ${GROUND - (k + 1) * FLOOR})`}>
          <Floor k={k} lit={done || k < built - 1 || said?.i === k} />
        </g>
      ))}
      {built > FLOORS && (
        <g transform={`translate(${left} ${GROUND - FLOORS * FLOOR})`}>
          <Roof />
        </g>
      )}

      {/* The next piece, hanging from the hook or on its way down. */}
      {waiting !== null && (
        <g key={`w${waiting}`} className="rv-pop" transform={`translate(${left} ${HOOK_Y})`}>
          <Piece n={waiting} />
        </g>
      )}
      {falling !== null && (
        <Mover
          key={`drop${falling}`}
          path={[
            [left, HOOK_Y],
            [left, slotY(falling)],
          ]}
          ms={Math.max(260, (slotY(falling) - HOOK_Y) * 4)}
          onDone={land}
        >
          <Piece n={falling} />
        </Mover>
      )}
      {done && <Fireworks key={`fw${said?.key ?? 0}`} />}

      {/* The crew. */}
      <SpriteG name="laptop" x={520} y={GROUND} px={4} />
      <SpriteG name="bot" x={690} y={GROUND} px={4} />
      <g key={`fm${said?.key ?? 0}`} className={said ? 'rv-hop' : undefined}>
        <SpriteG name={done ? 'flag' : 'otter'} x={FOREMAN} y={GROUND} px={4} flip />
      </g>
      <SpriteG name="pup" x={1128} y={GROUND} px={4} flip />

      {said ? (
        <Bubble
          key={`b${said.key}`}
          x={FOREMAN}
          y={GROUND - 80}
          text={m.say[said.i]}
          tone={TONES[said.i]}
        />
      ) : (
        <Bubble x={FOREMAN} y={GROUND - 80} text={m.start} tone="lime" />
      )}
    </Stage>
  )
}
