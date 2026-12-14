'use client'

import { ButtonBase } from '@/components/ui/button'
import {
  createContext,
  memo,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { pixelFont } from '@/components/home/pixel-font'

/*
 * The parts every feature hero scene is built from, so the thirteen scenes
 * share one look with the home page's river: a night sky, stepped hills, a
 * pixel ground, speech bubbles that type themselves, and things that move.
 *
 * A scene is an SVG 1600 by 400, drawn with crisp edges. Wide screens see all
 * of it; a phone sees the middle 700 (x 450 to 1150), so whatever a scene is
 * about stays inside that. Its controls are real buttons under the picture,
 * and what happens is said in a live region, so the toy works by keyboard
 * and screen reader too; the picture itself is decorative (aria-hidden).
 * Movement is the Web Animations API on transform (off the main thread) and
 * CSS; under prefers-reduced-motion things jump to where they end up.
 */

const W = 1600
const H = 400
export const GROUND = 300
/** What a phone sees. */
const SAFE = { x0: 450, x1: 1150 }

const REDUCED = '(prefers-reduced-motion: reduce)'
const readReduced = () => window.matchMedia(REDUCED).matches
function subscribeReduced(fn: () => void) {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener('change', fn)
  return () => mq.removeEventListener('change', fn)
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribeReduced, readReduced, () => false)
}

export function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

/** A stepped hill: `steps` rows of `step` high, each `w` narrower. */
function peak(cx: number, steps: number, base: number, w: number, step: number) {
  let d = `M${cx - steps * w} ${base}`
  for (let j = steps; j > 0; j--) {
    d += ` L${cx - j * w} ${base - (steps - j + 1) * step} L${cx - (j - 1) * w} ${base - (steps - j + 1) * step}`
  }
  for (let j = 1; j <= steps; j++) {
    d += ` L${cx + j * w} ${base - (steps - j + 1) * step} L${cx + j * w} ${base - (steps - j) * step}`
  }
  return `${d} Z`
}

/** Phones draw words bigger, about where they're anchored. */
const StageCtx = createContext({ k: 1 })
export const useStage = () => useContext(StageCtx)

// ─── Scenery ────────────────────────────────────────────────────────────────

const FAR = [
  { cx: 160, n: 11 },
  { cx: 560, n: 8 },
  { cx: 1040, n: 13 },
  { cx: 1420, n: 10 },
]
const NEAR = [
  { cx: 330, n: 5 },
  { cx: 700, n: 3 },
  { cx: 1210, n: 5 },
  { cx: 1540, n: 4 },
]

function Moon({ x = 1240, y = 70 }: { x?: number; y?: number }) {
  const r = 24
  const rows: ReactNode[] = []
  for (let dy = -r; dy < r; dy += 4) {
    const half = Math.floor(Math.sqrt(r * r - (dy + 2) * (dy + 2)) / 4) * 4
    rows.push(<rect key={dy} x={x - half} y={y + dy} width={half * 2} height={4} fill="#efe6cf" />)
  }
  return (
    <g opacity={0.85} className="rv-night">
      {rows}
      <rect x={x - 10} y={y - 10} width={8} height={8} fill="#d9cdb0" />
      <rect x={x + 6} y={y + 6} width={10} height={6} fill="#d9cdb0" />
    </g>
  )
}

/** The moon's place in light mode: a pixel sun with rays. */
function Sun({ x = 1240, y = 70 }: { x?: number; y?: number }) {
  const r = 22
  const rows: ReactNode[] = []
  for (let dy = -r; dy < r; dy += 4) {
    const half = Math.floor(Math.sqrt(r * r - (dy + 2) * (dy + 2)) / 4) * 4
    rows.push(<rect key={dy} x={x - half} y={y + dy} width={half * 2} height={4} fill="#ffc93c" />)
  }
  const rays = [
    [x - 2, y - 40, 4, 10],
    [x - 2, y + 30, 4, 10],
    [x - 40, y - 2, 10, 4],
    [x + 30, y - 2, 10, 4],
    [x - 30, y - 30, 6, 6],
    [x + 24, y - 30, 6, 6],
    [x - 30, y + 24, 6, 6],
    [x + 24, y + 24, 6, 6],
  ]
  return (
    <g className="rv-day">
      {rays.map(([rx, ry, w, h]) => (
        <rect key={`${rx}-${ry}`} x={rx} y={ry} width={w} height={h} fill="#ffb020" />
      ))}
      {rows}
      <rect x={x - 12} y={y - 12} width={10} height={6} fill="#ffe089" />
    </g>
  )
}

/** Hills, and the ground (or still water) in front of them: drawn once. */
const Backdrop = memo(function Backdrop({
  floor = 'ground',
  moon = true,
}: {
  floor?: 'ground' | 'water' | 'none'
  moon?: boolean
}) {
  const tufts: ReactNode[] = []
  if (floor === 'ground') {
    for (let x = 12; x < W; x += 24) {
      if (rand(x) > 0.6)
        tufts.push(<rect key={x} x={x} y={GROUND - 6} width={6} height={6} fill="#6f8f1f" />)
    }
  }
  return (
    <g shapeRendering="crispEdges" pointerEvents="none">
      {moon && <Moon />}
      {moon && <Sun />}
      {FAR.map((p) => (
        <g key={p.cx}>
          <path d={peak(p.cx, p.n, GROUND, 24, 12)} style={{ fill: 'var(--rv-far)' }} />
          <path
            d={peak(p.cx, 2, GROUND - (p.n - 2) * 12, 24, 12)}
            style={{ fill: 'var(--rv-far-top)' }}
          />
        </g>
      ))}
      {NEAR.map((p) => (
        <path key={p.cx} d={peak(p.cx, p.n, GROUND, 40, 10)} style={{ fill: 'var(--rv-near)' }} />
      ))}
      {floor === 'ground' && (
        <>
          <rect x={-W} y={GROUND} width={W * 3} height={H * 4} style={{ fill: 'var(--rv-soil)' }} />
          <rect x={-W} y={GROUND} width={W * 3} height={8} fill="#6f8f1f" />
          <rect x={-W} y={GROUND} width={W * 3} height={3} fill="#a8cf3a" />
          <rect
            x={-W}
            y={GROUND + 8}
            width={W * 3}
            height={6}
            style={{ fill: 'var(--rv-soil-2)' }}
          />
          {[180, 520, 860, 1300].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={GROUND + 40 + (i % 3) * 22}
              width={12}
              height={8}
              style={{ fill: 'var(--rv-soil-2)' }}
            />
          ))}
          {tufts}
        </>
      )}
      {floor === 'water' && (
        <>
          <rect
            x={-W}
            y={GROUND}
            width={W * 3}
            height={H * 4}
            style={{ fill: 'var(--rv-water)' }}
          />
          <rect x={-W} y={GROUND} width={W * 3} height={3} style={{ fill: 'var(--rv-edge)' }} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={Math.round(rand(i + 31) * 1500)}
              y={GROUND + 18 + i * 13}
              width={40 + Math.round(rand(i + 41) * 60)}
              height={3}
              style={{ fill: 'var(--rv-edge)' }}
              opacity={0.6}
            />
          ))}
        </>
      )}
    </g>
  )
})

// ─── Pixel things ───────────────────────────────────────────────────────────

/** A box with cut corners and a drop shadow, like the speech bubbles. */
export function Panel({
  x,
  y,
  w,
  h,
  edge = 'var(--sc-edge)',
  fill = 'var(--sc-deep)',
  logo = false,
  children,
}: {
  x: number
  y: number
  w: number
  h: number
  edge?: string
  fill?: string
  /** Frame it in the OpenLIT logo's gradient, as speech bubbles are. */
  logo?: boolean
  children?: ReactNode
}) {
  const top = logo ? LOGO.top : edge
  const mid = logo ? LOGO.mid : edge
  const low = logo ? LOGO.low : edge
  return (
    <g className="sc-screen" shapeRendering="crispEdges">
      <rect x={x + 5} y={y + 5} width={w} height={h} fill="#000" opacity={0.5} />
      <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill={fill} />
      <rect x={x + 4} y={y} width={w - 8} height={3} fill={top} />
      <rect x={x + 4} y={y + h - 3} width={w - 8} height={3} fill={low} />
      <rect x={x} y={y + 4} width={3} height={h / 2 - 4} fill={top} />
      <rect x={x} y={y + h / 2} width={3} height={h / 2 - 4} fill={mid} />
      <rect x={x + w - 3} y={y + 4} width={3} height={h / 2 - 4} fill={top} />
      <rect x={x + w - 3} y={y + h / 2} width={3} height={h / 2 - 4} fill={mid} />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill={top} />
      <rect x={x + w - 5} y={y + 2} width={3} height={3} fill={top} />
      <rect x={x + 2} y={y + h - 5} width={3} height={3} fill={low} />
      <rect x={x + w - 5} y={y + h - 5} width={3} height={3} fill={low} />
      {children}
    </g>
  )
}

/** The OpenLIT logo's orange gradient, light to deep. */
export const LOGO = { top: '#ff9d2e', mid: '#fa7904', low: '#f4500f' }

const MONO = 'ui-monospace, SFMono-Regular, Menlo, "PingFang SC", "Noto Sans SC", monospace'

/** About how wide a line of monospace is at a size: CJK characters take about 1.5 of a Latin one. */
export function textWidth(line: string, size = 13) {
  let n = 0
  for (const ch of line)
    n += /[\u2e80-\u9fff\uac00-\ud7af\uff00-\uffef\u3000-\u303f]/.test(ch) ? 1.55 : 1
  return n * size * 0.67
}

/** Monospace words inside a scene. */
export function T({
  x,
  y,
  children,
  size = 13,
  fill = '#f6f2ea',
  anchor,
  weight = 600,
  opacity,
}: {
  x: number
  y: number
  children: ReactNode
  size?: number
  fill?: string
  anchor?: 'start' | 'middle' | 'end'
  weight?: number
  opacity?: number
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily={MONO}
      fontSize={size}
      fontWeight={weight}
      letterSpacing={0.5}
      fill={fill}
      textAnchor={anchor}
      opacity={opacity}
    >
      {children}
    </text>
  )
}

/** A gold coin, 16 across. */
export function Coin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} shapeRendering="crispEdges">
      <rect x={-6} y={-8} width={12} height={16} fill="#b7791f" />
      <rect x={-8} y={-6} width={16} height={12} fill="#b7791f" />
      <rect x={-6} y={-6} width={12} height={12} fill="#ffd166" />
      <rect x={-2} y={-4} width={4} height={8} fill="#b7791f" />
    </g>
  )
}

/** A green gem, 16 across. */
export function Gem({
  x,
  y,
  s = 1,
  fill = '#3fbf8f',
}: {
  x: number
  y: number
  s?: number
  fill?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} shapeRendering="crispEdges">
      <rect x={-4} y={-8} width={8} height={4} fill="#aef0dc" />
      <rect x={-8} y={-4} width={16} height={6} fill={fill} />
      <rect x={-6} y={2} width={12} height={3} fill={fill} />
      <rect x={-2} y={5} width={4} height={3} fill={fill} />
      <rect x={-6} y={-4} width={4} height={3} fill="#e0faf2" />
    </g>
  )
}

// ─── Speech ─────────────────────────────────────────────────────────────────

export type Tone = 'orange' | 'lime' | 'blue' | 'white'
const TONES: Record<Tone, { edge: string; ink: string }> = {
  orange: { edge: '#ff8a4c', ink: '#ffd2bd' },
  lime: { edge: '#c6f24e', ink: '#e9ffb0' },
  blue: { edge: '#7c8cff', ink: '#d6dbff' },
  white: { edge: '#d9d4cb', ink: '#f6f2ea' },
}
const TYPE_MS = 26

/**
 * A speech bubble whose tail points down at (x, y), typing its line. Kept
 * inside what a phone sees; drawn bigger there. Give it a fresh key to
 * say something new.
 */
export function Bubble({
  x,
  y,
  text,
  tone = 'white',
  below = false,
}: {
  x: number
  y: number
  text: string
  tone?: Tone
  /** Hang under (x, y) instead of above it. */
  below?: boolean
}) {
  const { k } = useStage()
  const line = text.toUpperCase()
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const shown = reduce ? line.length : typed
  // The timer stops once the line is out, instead of ticking for nothing.
  const done = typed >= line.length
  useEffect(() => {
    if (reduce || done) return
    const id = window.setInterval(() => setTyped((n) => (n >= line.length ? n : n + 1)), TYPE_MS)
    return () => window.clearInterval(id)
  }, [line, reduce, done])
  const { edge, ink } = TONES[tone]
  const w = Math.round(textWidth(line, 14) + 36)
  const h = 34
  const lo = x + (SAFE.x0 - x) / k
  const hi = x + (SAFE.x1 - x) / k
  const left = Math.round(Math.max(lo + 6, Math.min(hi - w - 6, x - w / 2)))
  const top = below ? Math.round(y + 12) : Math.round(y - h - 12)
  const tx = Math.round(Math.max(left + 12, Math.min(left + w - 12, x)))
  return (
    <g transform={k === 1 ? undefined : `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <g className="rv-pop sc-screen" pointerEvents="none">
        <Panel x={left} y={top} w={w} h={h} edge={edge} logo />
        <g shapeRendering="crispEdges">
          {below ? (
            <>
              <rect x={tx - 3} y={top - 6} width={6} height={9} fill="var(--sc-deep)" />
              <rect x={tx - 6} y={top - 4} width={3} height={4} fill={LOGO.top} />
              <rect x={tx + 3} y={top - 4} width={3} height={4} fill={LOGO.top} />
              <rect x={tx - 3} y={top - 8} width={6} height={4} fill={LOGO.top} />
            </>
          ) : (
            <>
              <rect x={tx - 3} y={top + h - 3} width={6} height={6} fill="var(--sc-deep)" />
              <rect x={tx - 6} y={top + h} width={3} height={4} fill={LOGO.low} />
              <rect x={tx + 3} y={top + h} width={3} height={4} fill={LOGO.low} />
              <rect x={tx - 3} y={top + h + 4} width={6} height={4} fill={LOGO.low} />
            </>
          )}
        </g>
        <T x={left + 15} y={top + 22} size={14} fill={ink}>
          {line.slice(0, shown)}
        </T>
      </g>
    </g>
  )
}

// ─── Motion ─────────────────────────────────────────────────────────────────

type Pt = readonly [number, number]

/**
 * Moves its children along a path of points at an even speed, with the Web
 * Animations API (composited), then calls onDone. Under reduced motion it
 * lands at the end at once.
 */
export function Mover({
  path,
  ms,
  delay = 0,
  onDone,
  children,
}: {
  path: readonly Pt[]
  ms: number
  delay?: number
  onDone?: () => void
  children: ReactNode
}) {
  const ref = useRef<SVGGElement>(null)
  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  })
  // The path and timing are fixed for a mover's life: give it a new key to move again.
  const [start] = useState(() => ({ path, ms, delay }))
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const p = start.path
    const lens = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]))
    const total = lens.reduce((a, b) => a + b, 0) || 1
    let acc = 0
    const frames = p.map((q, i) => {
      if (i > 0) acc += lens[i - 1]
      return { transform: `translate(${q[0]}px, ${q[1]}px)`, offset: acc / total }
    })
    const reduce = readReduced()
    const a = el.animate(frames, {
      duration: reduce ? 1 : start.ms,
      delay: reduce ? 0 : start.delay,
      easing: 'linear',
      fill: 'forwards',
    })
    a.onfinish = () => done.current?.()
    return () => a.cancel()
  }, [start])
  return (
    <g ref={ref} style={{ transform: `translate(${start.path[0][0]}px, ${start.path[0][1]}px)` }}>
      {children}
    </g>
  )
}

/*
 * Whether a scene is worth animating: its tab is visible and its stage is on
 * screen. Each Stage reports itself here; scene timers skip their turn while
 * this is false, and the stage's CSS motion pauses (.rv-paused), so a scene
 * scrolled out of view costs nothing.
 */
const onScreen = new Set<Element>()
let stages = 0
export function sceneActive() {
  return document.visibilityState === 'visible' && (stages === 0 || onScreen.size > 0)
}

/** A value that changes on a timer while the scene is on screen. */
export function useTick(ms: number, on = true) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!on) return
    const id = window.setInterval(() => {
      if (sceneActive()) setN((v) => v + 1)
    }, ms)
    return () => window.clearInterval(id)
  }, [ms, on])
  return n
}

// ─── The stage ──────────────────────────────────────────────────────────────

/**
 * The scene's frame: the picture (wide, cropped to the middle on phones),
 * its controls under it, and a live region saying what just happened.
 */
/** The narrowest slice of the scene a frame shows: the safe area and a margin. */
const MIN_VIEW = SAFE.x1 - SAFE.x0 + 20

/**
 * Frames the scene to the box it fills: as wide as the box allows (never
 * narrower than the safe area), the ground near the bottom, sky above, and a
 * strip of ground under it where the controls sit, set into the scene.
 */
function frameFor(w: number, h: number, controls: number) {
  const band = controls + 20
  const sceneH = Math.max(h - band, 1)
  const vw = Math.max(MIN_VIEW, (W * 0.25 * w) / sceneH)
  const s = w / vw
  const vh = h / s
  const bottom = H + band / s - (H - GROUND) * 0.35
  return `${W / 2 - vw / 2} ${bottom - vh} ${vw} ${vh}`
}

export function Stage({
  label,
  status,
  controls,
  floor,
  moon,
  children,
}: {
  /** What the controls are for, as the group's name. */
  label: string
  /** What just happened, in words, read out politely. */
  status: string
  controls: ReactNode
  floor?: 'ground' | 'water' | 'none'
  moon?: boolean
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(1)
  const [view, setView] = useState(`${(W - 1160) / 2} 0 1160 ${H}`)
  const turn = useRef(0)
  /*
   * The scene has no buttons on it: a tap anywhere plays its next action, in
   * turn, as the home page's scene does. Parts a scene makes clickable
   * (cursor: pointer) keep their own action.
   */
  const play = (e: React.MouseEvent) => {
    const hit = (e.target as Element).closest('[style*="cursor"]')
    if (hit && hit !== e.currentTarget) return
    const btns = [...(bar.current?.querySelectorAll('button') ?? [])].filter((b) => !b.disabled)
    if (!btns.length) return
    btns[turn.current++ % btns.length].click()
  }
  useEffect(() => {
    const el = box.current
    const ctl = bar.current
    if (!el || !ctl) return
    const fit = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      setK(width < 640 ? 1.5 : 1)
      setView(frameFor(width, height, 0))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    // Off screen or in a hidden tab, the scene holds still (see sceneActive).
    const pause = () => el.classList.toggle('rv-paused', !sceneActive() || !onScreen.has(el))
    stages++
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) onScreen.add(el)
      else onScreen.delete(el)
      pause()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', pause)
    return () => {
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', pause)
      onScreen.delete(el)
      stages--
    }
  }, [])
  return (
    <StageCtx.Provider value={{ k }}>
      <div ref={box} className="relative w-full flex-1 sm:min-h-[20rem]">
        <svg
          viewBox={view}
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full cursor-pointer select-none"
          style={{ cursor: 'pointer', touchAction: 'manipulation' }}
          aria-hidden="true"
          onClick={play}
        >
          <Backdrop floor={floor} moon={moon} />
          <g shapeRendering="crispEdges">{children}</g>
        </svg>
        <div
          ref={bar}
          role="group"
          aria-label={label}
          className={`${pixelFont.className} sc-controls sr-only flex-wrap items-center justify-center gap-2 px-4 pb-4 focus-within:not-sr-only focus-within:absolute focus-within:inset-x-0 focus-within:bottom-0 focus-within:flex`}
        >
          {controls}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {status}
      </p>
    </StageCtx.Provider>
  )
}

/**
 * A scene action as a real button (UI SDK's, so an agent can press it by
 * name): hidden until a keyboard reaches it; a tap on the scene runs it too.
 */
export function Btn({
  onClick,
  pressed,
  disabled,
  children,
  tone = 'white',
}: {
  onClick: () => void
  pressed?: boolean
  disabled?: boolean
  children: ReactNode
  tone?: Tone
}) {
  return (
    <ButtonBase
      onClick={onClick}
      aria-pressed={pressed}
      disabled={disabled}
      className="sc-btn"
      style={{ ['--sc-edge' as string]: TONES[tone].edge }}
    >
      {children}
    </ButtonBase>
  )
}
