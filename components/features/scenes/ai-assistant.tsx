'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Door, useDoor } from './game-door'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import { numbers } from 'lib/i18n/numbers'
import en from '@/locales/en/ui/ai-assistant'
import { Bubble, Btn, GROUND, Mover, Stage, T, useTick } from './kit'
import { PANEL, ROOF, SlabG, type Kind } from './panel-art'
import { CAB, JIB, JIB_BRACE, JIB_END, MAST_BRACE, MAST_X, STEEL, STEEL_LOW } from './crane'
import type { SceneProps } from '.'

// The game behind the tower: fetched when someone heads for it, never with the page.
const loadGame = () => import('./wreck-game')
const WreckGame = dynamic(loadGame, { ssr: false })

const COPY = words('ai-assistant', en)

/*
 * AI Assistant: a building site at night. The otter, its foreman, asks for
 * something; the robot in the crane's cab answers and swings over the panel
 * that would do it. It hangs there until it's approved: then it drops onto
 * the tower, which is your AI stack going up. The tower is also a door:
 * click it to play Wrecking Bot (wreck-game.tsx) with the same crane.
 */

/** What each question's answer builds, in the order of the words' `asks`. */
const BUILDS: Kind[] = ['dashboard', 'budget', 'alert', 'experiment']

const TOWER_X = 800
const HOOK = 118
/** Where a waiting panel's top hangs, and where the trolley picks one up. */
const LOAD_Y = 136
const YARD_X = 960
const OTTER_X = 1078
const BUTTON_X = 1000
/** The tower keeps this many panels before the next; older ones sink into the hut. */
const KEEP = 2

type Phase = 'ask' | 'offer' | 'drop' | 'done'
type Built = { id: number; kind: Kind }

/** The time, outside render (the compiler can't tell a handler from render). */
const now = () => performance.now()

function Crane() {
  return (
    <g>
      {/* Ties from the peak, the counterweight behind. */}
      <path
        d={`M${MAST_X} 44L${MAST_X - 74} ${JIB - 14}M${MAST_X} 44L820 ${JIB - 14}`}
        stroke="#8a8f9c"
        strokeWidth={2}
        fill="none"
      />
      <path d={MAST_BRACE} stroke={STEEL_LOW} strokeWidth={3} />
      <rect x={MAST_X - 14} y={44} width={5} height={GROUND - 44} fill={STEEL} />
      <rect x={MAST_X + 9} y={44} width={5} height={GROUND - 44} fill={STEEL_LOW} />
      <rect x={MAST_X - 14} y={40} width={28} height={6} fill={STEEL} />
      <path d={JIB_BRACE} stroke={STEEL_LOW} strokeWidth={3} />
      <rect x={MAST_X - 84} y={JIB - 16} width={JIB_END - MAST_X + 84} height={4} fill={STEEL} />
      <rect x={MAST_X - 84} y={JIB - 2} width={JIB_END - MAST_X + 84} height={6} fill={STEEL} />
      <rect x={MAST_X - 84} y={JIB - 18} width={34} height={36} fill="var(--sc-edge)" />
      <rect x={MAST_X - 84} y={JIB - 18} width={34} height={5} fill="#8a8f9c" />
      <rect
        x={JIB_END - 6}
        y={JIB - 18}
        width={6}
        height={22}
        fill="#ef4444"
        className="sc-blink"
      />
      <rect x={MAST_X - 30} y={GROUND - 10} width={60} height={10} fill="#8a8f9c" />
    </g>
  )
}

/** The cab under the jib, the robot at its controls. Its lamps are amber while it waits. */
function Cab({ waiting }: { waiting: boolean }) {
  const { x, w, h } = CAB
  return (
    <g transform={`translate(${x} ${JIB + 4})`}>
      <rect width={w} height={h} fill="#120c08" />
      <rect x={3} y={3} width={w - 6} height={h - 6} fill={STEEL} />
      <rect x={8} y={8} width={w - 16} height={h - 26} fill="#ffe3a3" />
      <SpriteG name="bot" x={w / 2} y={h - 8} px={4} />
      <rect x={3} y={h - 19} width={w - 6} height={16} fill={STEEL_LOW} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={w / 2 - 14 + i * 11}
          y={h - 14}
          width={6}
          height={6}
          fill={waiting ? '#ffd166' : '#c6f24e'}
          className={waiting ? 'sc-blink' : undefined}
          style={waiting ? { animationDelay: `${i * 0.2}s` } : undefined}
        />
      ))}
    </g>
  )
}

/** The hut the tower stands on. */
function Hut({ sign }: { sign: string }) {
  const x = TOWER_X - 104
  return (
    <g>
      <rect x={x} y={ROOF} width={208} height={GROUND - ROOF} fill="var(--sc-body)" />
      <rect x={x - 6} y={ROOF} width={220} height={6} fill={STEEL} />
      <rect x={TOWER_X - 52} y={ROOF + 11} width={104} height={22} fill="var(--sc-deep)" />
      <T x={TOWER_X} y={ROOF + 27} size={14} fill="#fa7904" anchor="middle" weight={700}>
        {sign}
      </T>
      {[x + 14, x + 168].map((wx) => (
        <rect key={wx} x={wx} y={ROOF + 13} width={26} height={16} fill="#ffd166" opacity={0.9} />
      ))}
    </g>
  )
}

export default function AiAssistantScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const asks = m.asks(numbers(locale))
  // Opens with a panel on the hook, so the first frame already shows what it does.
  const [q, setQ] = useState(0)
  const [phase, setPhase] = useState<Phase>('offer')
  const [built, setBuilt] = useState<Built[]>([
    { id: -2, kind: 'dataset' },
    { id: -1, kind: 'evaluation' },
  ])
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => setStatus(''))
  const since = useRef(0)
  const next = useRef(1)

  const go = useCallback((p: Phase) => {
    since.current = now()
    setPhase(p)
  }, [])

  const ask = (i: number) => {
    setQ(i)
    setBuilt((b) => b.slice(-KEEP))
    setStatus(asks[i].ask)
    go('ask')
  }
  const offer = () => {
    setStatus(`${asks[q].answer} ${m.waiting}`)
    go('offer')
  }
  const approve = () => {
    if (phase === 'offer') go('drop')
  }
  const landed = () => {
    setBuilt((b) => [...b, { id: next.current++, kind: BUILDS[q] }])
    setStatus(asks[q].made)
    go('done')
  }

  // Left alone it goes round by itself; the otter presses the button.
  const tick = useTick(400, !way.playing)
  useEffect(() => {
    if (tick === 0) return
    const waited = now() - since.current
    if (phase === 'ask' && waited > 1900) offer()
    else if (phase === 'offer' && waited > 4200) approve()
    else if (phase === 'done' && waited > 3000) ask((q + 1) % asks.length)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  /** A tap moves things along: approve what's waiting, or ask the next thing. */
  const tap = () => {
    if (phase === 'offer') approve()
    else if (phase === 'ask') offer()
    else if (phase === 'done') ask((q + 1) % asks.length)
  }

  const kind = BUILDS[q]
  const waiting = phase === 'offer'
  const trolley = phase === 'ask' ? YARD_X : TOWER_X
  const slot = ROOF - (built.length + 1) * PANEL.h
  return (
    <Stage
      label={label}
      status={status}
      onTap={tap}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <WreckGame locale={locale} names={m.panels} onExit={way.leave} />
        ) : (
          // Over the drawn hut and the panels on it.
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{
              x: TOWER_X - 110,
              y: ROOF - KEEP * PANEL.h,
              w: 220,
              h: GROUND - ROOF + KEEP * PANEL.h,
            }}
          />
        )
      }
      controls={
        <>
          <Btn onClick={approve} disabled={!waiting} tone="lime">
            {m.approve}
          </Btn>
          {asks.map((a, i) => (
            <Btn key={a.ask} onClick={() => ask(i)} pressed={q === i} tone="blue">
              {a.ask}
            </Btn>
          ))}
        </>
      }
    >
      <Crane />
      <Cab waiting={waiting} />

      {/* Panels on the ground, ready to go up. */}
      <g transform={`translate(612 ${GROUND - 22})`}>
        <rect width={62} height={22} fill="#120c08" />
        <rect x={2} y={2} width={58} height={4} fill="#3fbf8f" />
        <rect x={2} y={6} width={58} height={14} fill="#23232e" />
      </g>
      <g transform={`translate(620 ${GROUND - 40})`}>
        <rect width={48} height={18} fill="#120c08" />
        <rect x={2} y={2} width={44} height={4} fill="#7c8cff" />
        <rect x={2} y={6} width={44} height={10} fill="#23232e" />
      </g>

      {/* The tower: new panels on top, the oldest sinking into the hut. */}
      {built.map((b, i) => (
        <g
          key={b.id}
          className="sc-ease"
          style={{
            transform: `translate(${TOWER_X - PANEL.w / 2}px, ${ROOF - (i + 1) * PANEL.h}px)`,
          }}
        >
          <SlabG kind={b.kind} name={m.panels[b.kind]} />
        </g>
      ))}
      {/* Its sign says what it does when you head for it, and now and then by itself. */}
      <Hut sign={way.near || tick % 10 > 4 ? m.play : 'OPENLIT'} />

      {/* The trolley, and what hangs from it until it's approved. */}
      <g className="sc-ease" style={{ transform: `translate(${trolley}px, ${JIB}px)` }}>
        <rect x={-18} y={2} width={36} height={9} fill="#120c08" />
        <rect x={-15} y={4} width={30} height={5} fill="#8a8f9c" />
        <g className={waiting ? 'sc-sway' : undefined}>
          <rect x={-1.5} y={10} width={3} height={HOOK - JIB - 8} fill="#8a8f9c" />
          <rect x={-5} y={HOOK - JIB} width={10} height={6} fill="#ffd166" />
          {waiting && (
            <g key={q} className="rv-pop">
              <path
                d={`M0 ${HOOK - JIB + 5}L${-PANEL.w / 2 + 12} ${LOAD_Y - JIB}M0 ${HOOK - JIB + 5}L${PANEL.w / 2 - 12} ${LOAD_Y - JIB}`}
                stroke="#8a8f9c"
                strokeWidth={2}
              />
              <g transform={`translate(${-PANEL.w / 2} ${LOAD_Y - JIB})`}>
                <SlabG kind={kind} name={m.panels[kind]} />
              </g>
            </g>
          )}
        </g>
      </g>
      {phase === 'drop' && (
        <Mover
          path={[
            [TOWER_X - PANEL.w / 2, LOAD_Y],
            [TOWER_X - PANEL.w / 2, slot],
          ]}
          ms={160}
          onDone={landed}
        >
          <SlabG kind={kind} name={m.panels[kind]} />
        </Mover>
      )}
      {phase === 'done' && (
        <g className="rv-pop">
          <rect x={TOWER_X - 70} y={slot + PANEL.h - 40} width={140} height={32} fill="#c6f24e" />
          <rect x={TOWER_X - 66} y={slot + PANEL.h - 36} width={132} height={24} fill="#1c2a10" />
          <T
            x={TOWER_X}
            y={slot + PANEL.h - 18}
            size={16}
            weight={700}
            fill="#c6f24e"
            anchor="middle"
          >
            {m.approved}
          </T>
        </g>
      )}

      {/* The approve button: it lights up when something waits for it. */}
      <g>
        <rect x={BUTTON_X - 13} y={GROUND - 30} width={26} height={30} fill="var(--sc-edge)" />
        <rect x={BUTTON_X - 18} y={GROUND - 34} width={36} height={7} fill="#8a8f9c" />
        <rect
          x={BUTTON_X - 11}
          y={GROUND - (phase === 'drop' ? 38 : 43)}
          width={22}
          height={phase === 'drop' ? 5 : 10}
          fill="#c6f24e"
          className={waiting ? 'sc-blink' : undefined}
          opacity={waiting ? 1 : 0.55}
        />
      </g>
      <SpriteG name="foreman" x={OTTER_X} y={GROUND} px={5} />

      {waiting && <Bubble key={`a${q}`} x={CAB.x + CAB.w / 2} y={JIB - 20} text={asks[q].answer} />}
      {phase === 'ask' && (
        <Bubble key={`q${q}`} x={OTTER_X} y={GROUND - 92} text={asks[q].ask} tone="blue" />
      )}
      {phase === 'done' && (
        <Bubble key={`d${q}`} x={OTTER_X} y={GROUND - 92} text={asks[q].done} tone="lime" />
      )}
    </Stage>
  )
}
