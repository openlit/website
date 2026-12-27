'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Door, useDoor } from './game-door'
import { SpriteG } from '@/components/home/pixel-critters'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/gateway'
import { numbers, type Numbers } from 'lib/i18n/numbers'
import { Bubble, Btn, Coin, GROUND, Mover, Panel, Stage, T, useStage, useTick } from './kit'
import type { SceneProps } from '.'

/** The time, for the autoplay's pause after a touch (read in handlers only). */
const now = () => performance.now()

// The game behind the signal box: fetched when someone heads for it, never with the page.
const loadGame = () => import('./gateway-game')
const GatewayGame = dynamic(loadGame, { ssr: false })

const COPY = words('gateway', en)
type Copy = (typeof COPY)['en']

/*
 * Gateway: a switchyard at night. Your app (the robot) sends calls down the
 * rails as carts; OpenLIT's signal box routes each to the first provider
 * that's up, answers repeats from its cache for free, and refuses calls past
 * the budget. Take a provider down and watch the next one take the call. The
 * signal box is also a door: click it to play Budget Defender (gateway-game.tsx).
 */

const PROVIDERS = [
  { name: 'Anthropic', y: 196, cost: 0.024 },
  { name: 'OpenAI', y: 242, cost: 0.019 },
  { name: 'Bedrock', y: 288, cost: 0.021 },
]
const RAIL = 288
const BOX = { x0: 696, x1: 824, top: 170 }
const STATION_X = 1040
const BUDGET = 0.5

type Cart = { id: number; kind: 'live' | 'cached' | 'refused'; target: number; leg: 'a' | 'b' }
type Pop = { id: number; x: number; y: number; text: string; fill: string }

function Readout({ spend, saved, m, n }: { spend: number; saved: number; m: Copy; n: Numbers }) {
  const { k } = useStage()
  const share = Math.min(1, spend / BUDGET)
  return (
    <g transform={`translate(470 26) scale(${k}) translate(-470 -26)`}>
      <Panel x={470} y={26} w={210} h={74} edge="var(--sc-edge)">
        <T x={486} y={50} size={13} fill="#b0aaa0">
          {m.spend}
        </T>
        <T x={664} y={50} size={14} fill="#f6f2ea" anchor="end">
          {n.usd(spend, 2)}
        </T>
        <T x={486} y={70} size={13} fill="#b0aaa0">
          {m.saved}
        </T>
        <T x={664} y={70} size={14} fill="#c6f24e" anchor="end">
          {n.usd(saved, 2)}
        </T>
        <rect x={486} y={80} width={178} height={8} fill="#1c1c24" />
        <rect
          x={486}
          y={80}
          width={Math.round(178 * share)}
          height={8}
          fill={share >= 1 ? '#ff5a4c' : '#fa7904'}
        />
      </Panel>
    </g>
  )
}

function Track({ y, from, to }: { y: number; from: number; to: number }) {
  const ties: React.ReactNode[] = []
  for (let x = from + 6; x < to; x += 22)
    ties.push(<rect key={x} x={x} y={y + 2} width={8} height={6} fill="#4a3424" />)
  return (
    <g>
      {ties}
      <rect x={from} y={y} width={to - from} height={3} fill="#8a8f9c" />
    </g>
  )
}

function CartBody({ kind }: { kind: Cart['kind'] }) {
  const body = kind === 'cached' ? '#ffd166' : kind === 'refused' ? '#ff5a4c' : '#fa7904'
  return (
    <g>
      <rect x={-18} y={-22} width={36} height={16} fill="#120c08" />
      <rect x={-16} y={-20} width={32} height={12} fill={body} />
      <rect x={-12} y={-17} width={10} height={3} fill="#120c08" opacity={0.5} />
      <rect x={-14} y={-6} width={8} height={6} fill="var(--sc-face)" />
      <rect x={6} y={-6} width={8} height={6} fill="var(--sc-face)" />
    </g>
  )
}

function Station({ p, up }: { p: (typeof PROVIDERS)[number]; up: boolean }) {
  const top = p.y - 44
  return (
    <g>
      {p.y < RAIL &&
        [STATION_X - 150, STATION_X - 60, STATION_X + 40].map((x) => (
          <rect key={x} x={x} y={p.y + 8} width={6} height={GROUND - p.y - 8} fill="#2a2230" />
        ))}
      <rect x={STATION_X} y={top} width={92} height={44} fill="var(--sc-body)" />
      <rect x={STATION_X - 4} y={top - 6} width={100} height={8} fill="var(--sc-edge)" />
      <rect
        x={STATION_X + 8}
        y={top + 12}
        width={14}
        height={14}
        fill={up ? '#c6f24e' : '#ff5a4c'}
      />
      <T x={STATION_X + 30} y={top + 24} size={11} fill={up ? '#f6f2ea' : '#85807a'}>
        {p.name.toUpperCase()}
      </T>
      {!up && (
        <g>
          <rect x={STATION_X + 8} y={top + 30} width={78} height={4} fill="#ff5a4c" />
        </g>
      )}
    </g>
  )
}

export default function GatewayScene({ locale, label }: SceneProps) {
  const m = COPY[locale]
  const n = numbers(locale)
  const cachedText = m.cached(n.usd(0))
  const [carts, setCarts] = useState<Cart[]>([])
  const [up, setUp] = useState([true, true, true])
  const [spend, setSpend] = useState(0.18)
  const [saved, setSaved] = useState(0.04)
  const [pops, setPops] = useState<Pop[]>([])
  const [say, setSay] = useState<{ who: 'box' | 'bot' | 'otter'; text: string; n: number } | null>(
    null
  )
  const [status, setStatus] = useState('')
  const way = useDoor(loadGame, () => {
    setCarts([])
    setPops([])
    setSay(null)
    setStatus('')
  })
  const next = useRef(1)
  const answered = useRef(false)
  const touched = useRef(0)

  const speak = useCallback((who: 'box' | 'bot' | 'otter', text: string) => {
    setSay({ who, text, n: next.current++ })
    setStatus(text)
  }, [])
  const pop = useCallback((x: number, y: number, text: string, fill: string) => {
    const id = next.current++
    setPops((p) => [...p.slice(-5), { id, x, y, text, fill }])
  }, [])

  const send = useCallback(
    (repeat: boolean) => {
      const id = next.current++
      if (spend >= BUDGET) {
        setCarts((c) => [...c, { id, kind: 'refused', target: -1, leg: 'a' }])
        return
      }
      if (repeat && answered.current) {
        setCarts((c) => [...c, { id, kind: 'cached', target: -1, leg: 'a' }])
        return
      }
      const target = up.findIndex(Boolean)
      setCarts((c) => [...c, { id, kind: 'live', target, leg: 'a' }])
    },
    [spend, up]
  )

  const arrive = useCallback(
    (cart: Cart) => {
      if (cart.leg === 'a') {
        if (cart.kind === 'cached') {
          setCarts((c) => c.filter((x) => x.id !== cart.id))
          setSaved((s) => s + 0.024)
          pop(760, BOX.top - 6, cachedText, '#ffd166')
          speak('otter', m.cacheHit)
          return
        }
        if (cart.kind === 'refused') {
          setCarts((c) => c.filter((x) => x.id !== cart.id))
          speak('box', m.refused)
          window.setTimeout(() => {
            setSpend(0.06)
            setStatus(m.reset)
          }, 2600)
          return
        }
        if (cart.target < 0) {
          setCarts((c) => c.filter((x) => x.id !== cart.id))
          speak('box', m.allDown)
          return
        }
        if (cart.target > 0) {
          const from = PROVIDERS[up.findIndex((u, i) => !u && i < cart.target)]?.name ?? 'Anthropic'
          speak('box', m.fellBack(from, PROVIDERS[cart.target].name))
        }
        setCarts((c) => c.map((x) => (x.id === cart.id ? { ...x, leg: 'b' } : x)))
        return
      }
      const p = PROVIDERS[cart.target]
      setCarts((c) => c.filter((x) => x.id !== cart.id))
      setSpend((s) => s + p.cost)
      answered.current = true
      pop(STATION_X + 46, p.y - 52, n.usdSigned(p.cost, 3), '#f6f2ea')
    },
    [pop, speak, up, m, n, cachedText]
  )

  // Keeps itself busy: a call every couple of seconds, a repeat now and then.
  const tick = useTick(2300, !way.playing)
  useEffect(() => {
    if (tick === 0 || now() - touched.current < 5000) return
    send(tick % 4 === 3)
    if (tick % 7 === 2) speak('bot', m.another)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])
  const user = (repeat: boolean) => {
    touched.current = now()
    send(repeat)
  }

  const toggle = (i: number) => {
    touched.current = now()
    setUp((u) => {
      const v = u.map((x, j) => (j === i ? !x : x))
      setStatus(v[i] ? m.isUp(PROVIDERS[i].name) : m.isDown(PROVIDERS[i].name))
      return v
    })
  }

  return (
    <Stage
      label={label}
      status={status}
      playing={way.playing}
      over={(f) =>
        way.playing ? (
          <GatewayGame locale={locale} box={BOX} onExit={way.leave} />
        ) : (
          // Over the drawn signal box, down to the ground.
          <Door
            way={way}
            label={m.playLabel}
            frame={f}
            at={{
              x: BOX.x0 - 8,
              y: BOX.top - 10,
              w: BOX.x1 - BOX.x0 + 16,
              h: GROUND - BOX.top + 10,
            }}
          />
        )
      }
      controls={
        <>
          <Btn onClick={() => user(false)} tone="orange">
            {m.send}
          </Btn>
          <Btn onClick={() => user(true)} tone="lime">
            {m.again}
          </Btn>
          {PROVIDERS.map((p, i) => (
            <Btn key={p.name} onClick={() => toggle(i)} pressed={!up[i]} tone="orange">
              {up[i] ? m.takeDown(p.name) : m.bringBack(p.name)}
            </Btn>
          ))}
        </>
      }
    >
      <Readout spend={spend} saved={saved} m={m} n={n} />

      {/* Rails: in to the box, then a switch out to each provider. */}
      <Track y={RAIL} from={430} to={BOX.x0} />
      {PROVIDERS.map((p) => (
        <g key={p.name}>
          <path
            d={`M${BOX.x1} ${RAIL} L${BOX.x1 + 50} ${RAIL} L${BOX.x1 + 80} ${p.y} L${STATION_X} ${p.y}`}
            stroke="#8a8f9c"
            strokeWidth={3}
            fill="none"
          />
          <Station p={p} up={up[PROVIDERS.indexOf(p)]} />
        </g>
      ))}

      {/* OpenLIT's signal box, its cache crate beside it. */}
      <g>
        <rect
          x={BOX.x0}
          y={BOX.top}
          width={BOX.x1 - BOX.x0}
          height={GROUND - BOX.top}
          fill="var(--sc-body)"
        />
        <rect
          x={BOX.x0 - 8}
          y={BOX.top - 10}
          width={BOX.x1 - BOX.x0 + 16}
          height={12}
          fill="#fa7904"
        />
        <rect x={BOX.x0 + 14} y={BOX.top + 22} width={100} height={22} fill="var(--sc-deep)" />
        <T x={760} y={BOX.top + 38} size={12} fill="#fa7904" anchor="middle">
          {/* Its sign says what it does when you head for it, and now and then by itself. */}
          {way.near || tick % 4 > 1 ? m.play : 'OPENLIT'}
        </T>
        <rect
          x={BOX.x0 + 14}
          y={BOX.top + 56}
          width={30}
          height={22}
          fill="#ffd166"
          opacity={0.85}
        />
        <rect
          x={BOX.x0 + 84}
          y={BOX.top + 56}
          width={30}
          height={22}
          fill="#ffd166"
          opacity={0.85}
        />
        <rect
          x={BOX.x0 + 44}
          y={BOX.top + 82}
          width={40}
          height={GROUND - BOX.top - 82}
          fill="var(--sc-deep)"
        />
        <rect x={BOX.x0 - 52} y={GROUND - 30} width={40} height={30} fill="#6b4a1e" />
        <rect x={BOX.x0 - 52} y={GROUND - 30} width={40} height={4} fill="#ffd166" />
        <T x={BOX.x0 - 32} y={GROUND - 10} size={9} fill="#ffd166" anchor="middle">
          {m.cache}
        </T>
      </g>

      {/* The app that calls. */}
      <SpriteG name="bot" x={486} y={GROUND} px={4} />
      <SpriteG name="flag" x={1200} y={GROUND} px={4} flip />

      {carts.map((c) =>
        c.leg === 'a' ? (
          <Mover
            key={`${c.id}a`}
            path={[
              [520, RAIL],
              [760, RAIL],
            ]}
            ms={1300}
            onDone={() => arrive(c)}
          >
            <CartBody kind={c.kind} />
          </Mover>
        ) : (
          <Mover
            key={`${c.id}b`}
            path={[
              [760, RAIL],
              [BOX.x1 + 50, RAIL],
              [BOX.x1 + 80, PROVIDERS[c.target].y],
              [STATION_X + 20, PROVIDERS[c.target].y],
            ]}
            ms={1100}
            onDone={() => arrive(c)}
          >
            <CartBody kind={c.kind} />
          </Mover>
        )
      )}

      {pops.map((p) => (
        <g key={p.id} className="sc-rise">
          {p.text === cachedText && <Coin x={p.x - 52} y={p.y - 5} />}
          <T x={p.x} y={p.y} size={14} fill={p.fill} anchor="middle">
            {p.text}
          </T>
        </g>
      ))}

      {say && (
        <Bubble
          key={say.n}
          x={say.who === 'box' ? 760 : say.who === 'bot' ? 486 : 1200}
          y={say.who === 'box' ? BOX.top - 16 : GROUND - 64}
          text={say.text}
          tone={say.who === 'box' ? 'orange' : say.who === 'otter' ? 'lime' : 'white'}
        />
      )}
    </Stage>
  )
}
