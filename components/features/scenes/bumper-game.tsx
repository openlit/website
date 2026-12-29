'use client'

import { useCallback, useRef, type PointerEvent } from 'react'
import { age, bake, bestScore, useSteering } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/bumper-game'
import { clamp } from 'lib/game'
import {
  AGENTS,
  BIG_FROM,
  BOOST_WAIT,
  FLOOR,
  KINDS,
  landsAt,
  LATE_FROM,
  newGame,
  step,
  type Car,
  type Game,
  type Happened,
} from 'lib/bumper-game'
import { CART, SEAT } from './cart'
import { label, MONO, sign, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { GROUND } from './kit'
import { CREAM, GOLD, LINE, ORANGE, RED, STEEL } from './paint'

/*
 * Bumper Cars, the Dashboards page's game: click the coaster and drive. The
 * mouse, a finger or the arrow keys steer; a click, a tap or Space boosts.
 * Escape leaves.
 *
 * Loaded only when someone heads for the coaster, so the page pays nothing
 * for it. The rules are in lib/bumper-game.ts; this draws them on a canvas
 * over the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('bumper-game', en)
const BEST = bestScore('openlit:bumper-best-saved')

const RULES = { newGame, step, wave: (g: Game) => g.wave }
/** Each agent's colour and its light edge: its bar's and its bills' cars. */
const PAINT = [
  ['#7c8cff', '#aab4ff'],
  ['#3fbf8f', '#7fe0bb'],
  ['#ffd166', '#ffe8a8'],
  ['#e879c6', '#f7b2e2'],
]
/** The dashboard: its box, the top and the foot of its bars. */
const BOARD = { x: 560, y: 18, w: 480, h: 94, line: 38, foot: 92 }
/** This near the end, its stripes flash. */
const BRINK = 85
/** A touch shorter than this is a tap: it boosts. */
const TAP_MS = 180

/** A hard hit's star. */
type Star = { x: number; r: number; age: number }
type Shown = View & {
  g: Game
  stars: Star[]
  /** How squashed each car is, by id: 1 as it's hit, then springing back. */
  hits: Map<number, number>
  /** Where the otter has just been, while it boosts. */
  trail: number[]
  /** Each agent's bar as drawn, easing to its budget, and how long it's still lit after a refill. */
  bars: { at: number; lit: number }[]
  budget: string
  otter: HTMLCanvasElement
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g } = v
  // Cars going over the edge fall behind the floor.
  const cars = [...g.bills, g.otter]
  drawBoard(ctx, rect, v)
  for (const c of cars) if (c.at === 'off') drawCar(ctx, rect, v, c)
  drawFloor(rect, v)
  v.trail.forEach((x, i) => {
    ctx.globalAlpha = (i / v.trail.length) * 0.5
    rect(x - 30, FLOOR.y - 38, 60, 26, ORANGE)
  })
  ctx.globalAlpha = 1
  // Where the next ones come down.
  for (const c of cars) {
    if (c.at !== 'in') continue
    const w = KINDS[c.kind].r * 1.6
    const x = landsAt(c)
    if (v.still || Math.floor(g.time * 12) % 2) rect(x - w / 2, FLOOR.y - 5, w, 5, GOLD)
  }
  for (const c of cars) if (c.at !== 'off') drawCar(ctx, rect, v, c)
  for (const e of v.stars) {
    const r = e.r * (0.55 + e.age * 0.6)
    ctx.globalAlpha = 1 - e.age
    ctx.beginPath()
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2
      const far = i % 2 ? r * 0.45 : r
      ctx.lineTo(e.x + Math.cos(a) * far, FLOOR.y - 30 + Math.sin(a) * far)
    }
    ctx.closePath()
    ctx.lineWidth = 8
    ctx.lineJoin = 'miter'
    ctx.strokeStyle = LINE
    ctx.stroke()
    ctx.fillStyle = e.age < 0.35 ? CREAM : GOLD
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

/** The dashboard over the floor: a bar for the budget each agent has left. */
function drawBoard(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still, bars } = v
  const { x, y, w, h, line, foot } = BOARD
  const blink = still || Math.floor(g.time * 8) % 2 > 0
  for (const at of [x + 40, x + w - 40]) {
    rect(at - 8, y + h, 16, FLOOR.y - y - h, LINE)
    rect(at - 4, y + h, 8, FLOOR.y - y - h, STEEL)
  }
  sign(rect, x, y, w, h)
  const col = w / AGENTS.length
  bars.forEach((bar, i) => {
    const mid = x + col * (i + 0.5)
    const up = Math.min(1, bar.at) * (foot - line)
    const near = g.budget[i] < 0.3 && blink
    const wide = col * 0.5
    rect(mid - wide / 2, line, wide, foot - line, '#1c1c24')
    rect(mid - wide / 2, foot - up, wide, up, bar.lit > 0 ? '#ffffff' : near ? RED : PAINT[i][0])
    if (!near) rect(mid - wide / 2, foot - up, wide, Math.min(up, 4), PAINT[i][1])
    ctx.font = `700 ${v.phone ? 17 : 13}px ${MONO}`
    ctx.fillStyle = near ? RED : PAINT[i][0]
    ctx.fillText(AGENTS[i], mid, foot + (v.phone ? 17 : 15), col - 6)
  })
  ctx.font = `700 ${v.phone ? 15 : 11}px ${MONO}`
  ctx.textAlign = 'left'
  ctx.fillStyle = CREAM
  ctx.fillText(v.budget, x + 6, line - 6)
  ctx.textAlign = 'center'
}

/** The raised floor: striped where it ends, bulbs along its front that light as the boost charges. */
function drawFloor(rect: Rect, { g, still }: Shown) {
  const { x0, x1, y } = FLOOR
  const w = x1 - x0
  for (const x of [x0 + 60, x0 + 220, x1 - 220, x1 - 60]) {
    rect(x - 9, y + 20, 18, GROUND - y - 20, LINE)
    rect(x - 5, y + 20, 10, GROUND - y - 20, STEEL)
  }
  rect(x0 - 4, y - 2, w + 8, 34, LINE)
  rect(x0, y + 2, w, 26, '#2a2a33')
  rect(x0, y + 2, w, 5, STEEL)
  // The stripes flash red while the otter is about to go over them.
  const brink = (gap: number) =>
    g.otter.at === 'floor' && gap < BRINK && (still || Math.floor(g.time * 10) % 2) ? RED : GOLD
  const [left, right] = [brink(g.otter.x - x0), brink(x1 - g.otter.x)]
  for (let i = 0; i < 4; i++) {
    rect(x0 + i * 12, y + 2, 12, 26, i % 2 ? LINE : left)
    rect(x1 - 12 - i * 12, y + 2, 12, 26, i % 2 ? LINE : right)
  }
  const bulbs = 21
  const lit = (1 - g.charge / BOOST_WAIT) * bulbs
  const wave = still ? 0 : Math.floor(g.time * 6)
  for (let i = 0; i < bulbs; i++) {
    const x = x0 + 64 + (i * (w - 128)) / (bulbs - 1)
    const on = i < lit
    rect(x - 4, y + 13, 8, 8, on ? (g.charge > 0 || (i + wave) % 3 ? ORANGE : GOLD) : '#4a4a55')
  }
}

function drawCar(ctx: CanvasRenderingContext2D, plain: Rect, v: Shown, c: Car) {
  const { g } = v
  const hit = v.hits.get(c.id) ?? 0
  // White for a blink as it's hit.
  const rect: Rect = (x, y, w, h, fill) =>
    plain(x, y, w, h, hit > 0.8 && c.kind !== 'otter' && fill !== LINE ? '#ffffff' : fill)
  const winding = c.mood === 'wind' && c.at === 'floor'
  const buzz = winding && !v.still ? Math.sin(g.time * 80) * 3 : 0
  // Blinks while it can't be pushed.
  if (c.kind === 'otter' && g.safe > 0 && c.at !== 'off')
    ctx.globalAlpha = Math.floor(g.time * 10) % 2 ? 0.5 : 0.9
  ctx.save()
  ctx.translate(c.x + buzz, c.y)
  if (c.at === 'off') ctx.rotate(Math.sign(c.vx) * Math.min(1.8, Math.max(0, c.y - FLOOR.y) / 80))
  // Flat as it's hit, a little tall as it springs back.
  const flat = v.still ? 0 : Math.sin(hit * hit * Math.PI * 1.5 - Math.PI) * 0.16
  ctx.scale(c.face * (1 + flat), 1 - flat)
  if (c.kind === 'otter') {
    ctx.scale(1.38, 1.38)
    const { otter } = v
    const [w, h] = [otter.width * 3, otter.height * 3]
    ctx.drawImage(otter, -w / 2, SEAT - h, w, h)
    for (const [x, y, cw, ch, fill] of CART) rect(x, y, cw, ch, fill)
  } else drawBill(ctx, rect, c, winding, v.phone)
  ctx.restore()
  ctx.globalAlpha = 1
  if (winding) {
    label(ctx, '!', c.x, c.y - 108, 30, RED)
  }
}

/** A bill at the wheel, facing right, its wheels on (0, 0). */
function drawBill(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  c: Car,
  winding: boolean,
  phone: boolean
) {
  const { r } = KINDS[c.kind]
  const [fill, light] = PAINT[c.agent]
  const u = r / 26
  const top = -72 * u
  // The sheet, a red band across it, its torn bottom inside the car.
  rect(-17 * u - 3, top - 3, 34 * u + 6, 56 * u, LINE)
  rect(-17 * u, top, 34 * u, 52 * u, c.kind === 'late' ? '#ff8a80' : CREAM)
  rect(-17 * u, top, 34 * u, 13 * u, RED)
  // The dollar sign reads the same whichever way it drives.
  ctx.save()
  ctx.scale(c.face, 1)
  ctx.font = `700 ${12 * u}px ${MONO}`
  ctx.fillStyle = CREAM
  ctx.fillText('$', 0, top + 11 * u)
  ctx.restore()
  const dazed = c.stun > 0 || c.at === 'off'
  for (const x of [-7, 6]) {
    if (dazed) rect(x * u, top + 23 * u, 8 * u, 3 * u, LINE)
    else {
      rect(x * u, top + 19 * u, 8 * u, 9 * u, LINE)
      rect((x + 4) * u, top + 22 * u, 3 * u, 3 * u, CREAM)
      rect((x - 1) * u, top + 16 * u, 10 * u, 3 * u, RED)
    }
  }
  const open = dazed || winding || c.mood === 'rush'
  rect(-5 * u, top + 33 * u, 16 * u, (open ? 8 : 4) * u, LINE)

  // The car: a rubber bumper all round, wheels, a light edge.
  rect(-r - 2, -31 * u, r * 2 + 4, 25 * u, LINE)
  rect(-r + 2, -28 * u, r * 2 - 4, 19 * u, fill)
  rect(-r + 2, -28 * u, r * 2 - 4, 5 * u, light)
  for (const x of [-r - 2, r - 4]) rect(x, -24 * u, 6, 15 * u, '#4a4a55')
  for (const x of [-r * 0.55, r * 0.55]) {
    rect(x - 7 * u, -11 * u, 14 * u, 11 * u, LINE)
    rect(x - 3 * u, -7 * u, 6 * u, 5 * u, STEEL)
  }
  // Whose it is, painted on the side; on phones its colour says so.
  if (phone) return
  ctx.scale(c.face, 1)
  ctx.font = `700 ${9 * u}px ${MONO}`
  ctx.fillStyle = LINE
  ctx.fillText(AGENTS[c.agent], 0, -13 * u, r * 2 - 12)
}

export default function BumperGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const pressed = useRef(0)
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const v: Shown = Object.assign(view, {
        ...{ g, stars: [], hits: new Map(), trail: [], budget: t.budget, otter: bake('otter') },
        bars: g.budget.map((at) => ({ at, lit: 0 })),
      })
      const show = (e: Happened) => {
        if (e.type === 'bump') {
          fx.burst(e.x, FLOOR.y - 24, GOLD, Math.min(16, e.power / 50), 120 + e.power / 4)
          if (e.power > 170) for (const id of e.ids) v.hits.set(id, 1)
          if (!e.mine || e.power <= 420) return
          v.stars.push({ x: e.x, r: Math.min(62, 24 + e.power / 26), age: 0 })
          fx.thump(Math.min(11, e.power / 100), Math.min(0.09, e.power / 11000))
        } else if (e.type === 'out') {
          const x = clamp(e.x, v.frame.x + 60, v.frame.x + v.frame.w - 60)
          const text = fmt.usdSigned(e.amount)
          const times = e.combo > 1 ? `${text} ×${e.combo}` : text
          fx.pop(x, FLOOR.y - 60, times, GOLD, 18 + e.combo * 3)
          fx.burst(e.x, FLOOR.y, GOLD, 8 + e.combo * 4, 300)
          v.bars[e.agent].lit = 0.15
          if (e.last) fx.slow = 0.45
        } else if (e.type === 'budget') {
          v.bars[e.agent].lit = 0.3
          fx.thump(8)
          const x = BOARD.x + (BOARD.w / AGENTS.length) * (e.agent + 0.5)
          fx.burst(x, BOARD.foot, RED, 16, 240)
          fx.pop(BOARD.x + BOARD.w / 2, FLOOR.y - 84, t.overBudget, RED, 26)
        } else if (e.type === 'fell') {
          fx.thump(8)
          fx.burst(e.x, FLOOR.y, RED, 14, 260)
        } else if (e.type === 'land') {
          v.hits.set(e.id, 0.75)
          fx.burst(e.x, FLOOR.y, STEEL, 6, 120)
        } else if (e.type === 'wave')
          view.news(e.n, e.n === BIG_FROM ? t.big : e.n === LATE_FROM ? t.late : '')
      }
      const move = (dt: number) => {
        if (g.boost > 0 && !v.still) v.trail.push(g.otter.x)
        if (g.boost <= 0 || v.trail.length > 8) v.trail.shift()
        for (const [id, h] of v.hits) {
          if (h > dt * 3.5) v.hits.set(id, h - dt * 3.5)
          else v.hits.delete(id)
        }
        v.bars.forEach((b, i) => {
          b.at += (g.budget[i] - b.at) * Math.min(1, dt * 9)
          b.lit = Math.max(0, b.lit - dt)
        })
        age(v.stars, (e) => (e.age += dt * 5))
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.lives, low: g.lives < 2, times: g.combo }),
      }
    },
    [locale, t]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell

  const steer = useCallback(
    (dir: number) => {
      const g = gameRef.current
      if (!g) return
      g.steer = dir
      if (!dir) return
      g.target = null
      setMoved(true)
    },
    [gameRef, setMoved]
  )
  const press = useCallback(() => {
    if (phase === 'run' && gameRef.current) gameRef.current.push = true
    else act()
  }, [gameRef, phase, act])
  useSteering(seen, steer, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    // Pointing past the end means the end.
    g.target = clamp(at(e).x, FLOOR.x0 + 12, FLOOR.x1 - 12)
    setMoved(true)
    if (e.type !== 'pointerdown' || phase !== 'run') return
    if (e.pointerType === 'mouse') g.push = true
    else pressed.current = performance.now()
  }
  const release = () => {
    if (performance.now() - pressed.current < TAP_MS && gameRef.current) gameRef.current.push = true
    pressed.current = 0
  }

  return (
    <GameShell
      name="bumper"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.lives}
        </span>
      }
      canvasClass="touch-none"
      onAim={aim}
      onRelease={release}
      onExit={onExit}
    />
  )
}
