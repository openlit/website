'use client'

import { useCallback, useRef, type PointerEvent } from 'react'
import { bake, bakeGrid, bestScore, useSteering } from '@/components/home/game-kit'
import { PALETTE } from '@/components/home/pixel-critters'
import {
  MONO,
  sign,
  useGameCanvas,
  type Rect,
  type View,
} from '@/components/features/scenes/game-canvas'
import { GameShell } from '@/components/features/scenes/game-shell'
import { CREAM, GOLD, LINE, ORANGE, RED, STEEL } from '@/components/features/scenes/paint'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/pricing-game'
import scenesEn from '@/locales/en/ui/levels-scene'
import {
  BALL,
  FLIPPER,
  flipperAt,
  FLOORS,
  GATE_HALF,
  isOpen,
  MID,
  newGame,
  ROOM,
  step,
  WALLS,
  type Game,
  type Happened,
} from 'lib/pricing-game'
import { TONES, TRACKS } from './castle'

/*
 * Plan Pinball, the pricing page's game: click the castle and shoot an otter
 * up through the plans. The left and right arrows, or a press on either side,
 * work the flippers; Space works both. Escape leaves.
 *
 * Loaded only when someone heads for the castle, so the page pays nothing for
 * it. The rules are in lib/pricing-game.ts; this draws them on a canvas over
 * the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('pricing-game', en)
const SCENE = words('levels-scene', scenesEn)
const BEST = bestScore('openlit:pricing-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.lap }
/** The plans beside the room: which one the ball's on, and how full each is. */
const TOWER = { x: 468, y: 44, w: 118, row: 62 }
/** How far apart the floors are drawn. */
const STOREY = ROOM.foot - ROOM.top + 12
const OTTER_X = 1100
/** Seconds both flippers stay up after Space. */
const BOTH_FOR = 0.16

/** The otter curled into a ball, two units to a cell. */
const CURLED = [
  '..kkkkkk..',
  '.kbbbbbbk.',
  'kbbbbbbbbk',
  'kbebbbbebk',
  'kbccccccbk',
  'kbccnnccbk',
  'kbbccccbbk',
  'kdbbbbbbdk',
  '.kddddddk.',
  '..kkkkkk..',
]

/** A bumper: a round token, `r` across half of it, three units to a cell. */
const CELL = 3
const tokens = new Map<string, HTMLCanvasElement>()
function token(floor: number, r: number, lit: boolean) {
  const key = `${floor}:${r}:${lit}`
  let made = tokens.get(key)
  if (made) return made
  const n = Math.round(r / CELL)
  const grid = Array.from({ length: n * 2 }, (_, y) =>
    Array.from({ length: n * 2 }, (_, x) => {
      const [dx, dy] = [x + 0.5 - n, y + 0.5 - n]
      const far = Math.hypot(dx, dy)
      if (far > n) return '.'
      if (far > n - 1.2) return 'k'
      if (far > n * 0.62) return dx + dy < -n * 0.5 ? 'l' : dx + dy > n * 0.6 ? 'd' : 'm'
      return far > n * 0.62 - 1 ? 'k' : 'i'
    }).join('')
  )
  const [m, l, d] = TONES[floor]
  made = bakeGrid(grid, { k: LINE, m: lit ? '#ffffff' : m, l: lit ? '#ffffff' : l, d, i: d })
  tokens.set(key, made)
  return made
}

type Shown = View & {
  g: Game
  /** How far up the castle we're looking, in floors. */
  look: number
  /** How lit each bumper on this floor still is, 1 to 0. */
  lit: number[]
  /** Where the ball has just been. */
  trail: { x: number; y: number }[]
  /** How high the otter beside the castle is hopping, 1 to 0. */
  hop: number
  time: number
  curled: HTMLCanvasElement
  otter: HTMLCanvasElement
  names: string[]
}

function drawRoom(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, floor: number) {
  const { g, still } = v
  const { x0, x1, top, foot } = ROOM
  const [mid, light, dark] = TONES[floor]
  const here = floor === g.floor
  rect(x0, top, x1 - x0, foot - top + 12, '#15151c')
  ctx.globalAlpha = 0.16
  rect(x0, top, x1 - x0, foot - top + 12, dark)
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 8; c++)
      rect(x0 + 16 + c * 52 + (r % 2) * 26, top + 22 + r * 28, 18, 3, light)
  ctx.globalAlpha = here ? 0.5 : 0.25
  ctx.font = `700 34px ${MONO}`
  ctx.fillStyle = mid
  ctx.fillText(v.names[floor], MID, 196, 300)
  ctx.globalAlpha = 1

  // The stone at the sides: cut corners at the top, slopes down to the flippers.
  const shape = (points: number[][]) => {
    ctx.beginPath()
    for (const [x, y] of points) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = '#3a3a46'
    ctx.fill()
  }
  for (const face of [1, -1]) {
    const at = (x: number) => (face > 0 ? x0 + x : x1 - x)
    const pivot = MID - x0 - FLIPPER.out
    shape([
      [at(0), top],
      [at(30), top],
      [at(0), top + 30],
    ])
    shape([
      [at(0), 198],
      [at(pivot), FLIPPER.y - FLIPPER.r],
      [at(pivot), foot + 12],
      [at(0), foot + 12],
    ])
  }
  ctx.lineCap = 'round'
  ctx.lineWidth = 5
  ctx.strokeStyle = mid
  for (const [ax, ay, bx, by] of WALLS) {
    ctx.beginPath()
    ctx.moveTo(ax, ay + 2)
    ctx.lineTo(bx, by + 2)
    ctx.stroke()
  }

  // The ceiling, and its gate: bars while the plan has room, arrows once it's full.
  rect(x0, top - 12, x1 - x0, 12, LINE)
  rect(x0, top - 9, x1 - x0, 6, STEEL)
  const { gate } = FLOORS[floor]
  if (gate) {
    const [a, b] = [gate - GATE_HALF, gate + GATE_HALF]
    rect(a - 6, top - 12, GATE_HALF * 2 + 12, 16, LINE)
    if (isOpen(g, floor)) {
      const on = still || Math.floor(v.time * 6) % 2 > 0
      rect(a, top - 12, GATE_HALF * 2, 16, on ? GOLD : '#5a4a1c')
      for (let i = 0; i < 3; i++) {
        const y = top + 44 - i * 14 - (still ? 0 : (v.time * 40) % 14)
        ctx.globalAlpha = 0.35 + i * 0.25
        for (const s of [-1, 1]) {
          rect(gate + (s > 0 ? 0 : -8), y, 8, 5, GOLD)
          rect(gate + (s > 0 ? 8 : -16), y + 5, 8, 5, GOLD)
        }
        ctx.globalAlpha = 1
      }
    } else for (let x = a + 4; x < b; x += 13) rect(x, top - 12, 6, 14, '#5d616c')
    rect(a - 6, top - 12, 6, 18, mid)
    rect(b, top - 12, 6, 18, mid)
  }

  FLOORS[floor].bumpers.forEach(({ x, y, r }, i) => {
    const hit = (here && v.lit[i]) || 0
    const w = (r + hit * 5) * 2
    ctx.drawImage(token(floor, r, hit > 0.55), x - w / 2, y - w / 2, w, w)
    ctx.font = `700 ${r * 0.9}px ${MONO}`
    ctx.fillStyle = hit > 0.55 ? LINE : light
    ctx.fillText('$', x, y + r * 0.32)
  })
}

function drawFlippers(ctx: CanvasRenderingContext2D, g: Game) {
  ctx.lineCap = 'round'
  for (const i of [0, 1]) {
    const f = flipperAt(g, i)
    const line = (w: number, fill: string, lift = 0) => {
      ctx.beginPath()
      ctx.moveTo(f.x, f.y + lift)
      ctx.lineTo(f.tx, f.ty + lift)
      ctx.lineWidth = w
      ctx.strokeStyle = fill
      ctx.stroke()
    }
    line(FLIPPER.r * 2 + 5, LINE)
    line(FLIPPER.r * 2, ORANGE)
    line(3, '#ffc089', -3)
    ctx.beginPath()
    ctx.arc(f.x, f.y, 4, 0, 7)
    ctx.fillStyle = CREAM
    ctx.fill()
  }
}

function drawBall(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, x: number, y: number) {
  v.trail.forEach((p, i) => {
    ctx.globalAlpha = (i / v.trail.length) * 0.35
    const s = 6 + i
    rect(p.x - s / 2, p.y - s / 2, s, s, ORANGE)
  })
  ctx.globalAlpha = 1
  ctx.save()
  ctx.translate(x, y)
  if (!v.still) ctx.rotate(v.g.ball.spin)
  const r = BALL + 2
  ctx.drawImage(v.curled, -r, -r, r * 2, r * 2)
  ctx.restore()
}

/** The plans, highest on top: the tokens each has tracked, and which one the ball is on. */
function drawTower(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, phone, still } = v
  const { x, y, w, row } = TOWER
  sign(rect, x, y, w, row * 4)
  ctx.textAlign = 'left'
  FLOORS.forEach(({ fills }, i) => {
    const top = y + (3 - i) * row
    const [mid, light] = TONES[i]
    const here = i === g.floor
    if (here) rect(x + 3, top + 3, w - 6, row - 6, '#2a2a33')
    if (here) rect(x + 3, top + 3, 5, row - 6, mid)
    ctx.font = `700 ${phone ? 19 : 15}px ${MONO}`
    ctx.fillStyle = here ? light : '#b0aaa0'
    ctx.fillText(v.names[i], x + 15, top + 27, w - 24)
    const full = Math.min(1, g.hits[i] / fills)
    const open = full >= 1 && (still || Math.floor(v.time * 6) % 2)
    rect(x + 14, top + 37, w - 28, 12, LINE)
    rect(x + 16, top + 39, w - 32, 8, '#3a3a46')
    rect(x + 16, top + 39, (w - 32) * full, 8, open ? '#ffffff' : mid)
  })
  ctx.textAlign = 'center'
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g } = v
  const { x0, x1, top, foot } = ROOM
  // The castle round the room.
  for (const [x, w] of [
    [x0 - 22, 22],
    [x1, 22],
  ]) {
    rect(x - 3, top - 26, w + 6, foot - top + 26, LINE)
    rect(x, top - 23, w, foot - top + 23, '#8a8f9c')
    for (let r = 0; r < 10; r++) rect(x + (r % 2) * 10, top - 12 + r * 30, 12, 3, '#6d717d')
  }

  ctx.save()
  ctx.beginPath()
  ctx.rect(x0, top - 12, x1 - x0, foot - top + 12)
  ctx.clip()
  for (const floor of [Math.floor(v.look), Math.ceil(v.look)]) {
    ctx.save()
    ctx.translate(0, (v.look - floor) * STOREY)
    drawRoom(ctx, rect, v, floor)
    ctx.restore()
    if (v.look === floor) break
  }
  drawFlippers(ctx, g)
  if (g.travel) {
    const { from, to, t } = g.travel
    drawBall(ctx, rect, v, from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t)
  } else drawBall(ctx, rect, v, g.ball.x, g.ball.y)
  ctx.restore()

  drawTower(ctx, rect, v)
  const [w, h] = [v.otter.width * 4, v.otter.height * 4]
  const up = v.still ? 0 : Math.sin(v.hop * Math.PI) * 26
  ctx.drawImage(v.otter, OTTER_X - w / 2, foot - h - up, w, h)
}

export default function PricingGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const { levels } = SCENE[locale]
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const names = levels.slice(1)
      const v: Shown = Object.assign(view, {
        ...{ g, look: g.floor, lit: [], trail: [], hop: 0, time: 0, names },
        ...{ curled: bakeGrid(CURLED, PALETTE), otter: bake('otter') },
      })
      const show = (e: Happened) => {
        const [mid, light] = TONES[g.floor]
        if (e.type === 'hit') {
          v.lit[e.bumper] = 1
          v.hop = v.hop || 1
          fx.burst(e.x, e.y, light, 4 + Math.min(5, e.combo) * 2, 170)
          const { fills } = FLOORS[g.floor]
          const text = TRACKS[g.floor] ? `+${fmt.compact(TRACKS[g.floor] / fills)}` : ''
          fx.pop(e.x, e.y - 18, fmt.usdSigned(e.amount), GOLD, 15 + Math.min(5, e.combo) * 2)
          if (text && g.hits[g.floor] <= fills) fx.pop(e.x, e.y + 4, text, light, 12)
          fx.thump(2 + Math.min(5, e.combo) * 0.6, 0.02)
        } else if (e.type === 'open') {
          fx.pop(MID, 176, t.open, GOLD, 26)
          fx.burst(FLOORS[e.floor].gate, ROOM.top + 8, GOLD, 18, 260)
          fx.thump(5, 0.06)
          view.news(g.lap, t.shoot)
        } else if (e.type === 'climb') {
          v.trail.length = 0
          v.lit = []
          fx.pop(MID, 150, names[e.floor], light, 30)
          fx.burst(MID, 220, mid, 20, 320)
          if (e.first && e.floor === FLOORS.length - 1) view.news(g.lap, t.top)
        } else if (e.type === 'jackpot') {
          fx.pop(MID, 130, t.jackpot, GOLD, 34)
          fx.pop(MID, 172, fmt.usdSigned(e.amount), CREAM, 28)
          for (const [x, tone] of [
            [700, GOLD],
            [820, CREAM],
            [940, ORANGE],
          ] as const)
            fx.burst(x, 110, tone, 22, 420)
          fx.thump(12, 0.15)
          fx.slow = 0.6
          view.news(g.lap)
        } else if (e.type === 'drop' || e.type === 'again' || e.type === 'lost') {
          v.trail.length = 0
          v.lit = []
          if (e.type === 'again') fx.pop(MID, 150, t.again, light, 22)
          if (e.type !== 'lost') return
          fx.burst(MID, ROOM.foot - 10, RED, 18, 300)
          fx.thump(8)
        }
      }
      const move = (dt: number) => {
        v.time += dt
        v.look = g.travel ? g.floor - (g.travel.up ? 1 : -1) * (1 - g.travel.t) : g.floor
        if (v.still) v.look = g.floor
        v.lit = v.lit.map((n) => Math.max(0, n - dt * 5))
        v.hop = Math.max(0, v.hop - dt * 3)
        if (v.still || g.travel) return
        v.trail.push({ x: g.ball.x, y: g.ball.y })
        if (v.trail.length > 9) v.trail.shift()
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.balls, low: g.balls < 2, times: Math.min(5, g.combo) }),
      }
    },
    [locale, t, levels]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell
  /** Which flipper each finger, or the mouse, is holding up. */
  const fingersRef = useRef(new Map<number, number>())

  const steer = useCallback(
    (_: number, left: boolean, right: boolean) => {
      if (!gameRef.current) return
      gameRef.current.held = [left, right]
      if (left || right) setMoved(true)
    },
    [gameRef, setMoved]
  )
  const press = useCallback(() => {
    if (phase !== 'run' || !gameRef.current) return act()
    gameRef.current.both = BOTH_FOR
    setMoved(true)
  }, [gameRef, phase, act, setMoved])
  useSteering(seen, steer, press, onExit)

  const hold = () => {
    const sides = [...fingersRef.current.values()]
    if (gameRef.current) gameRef.current.held = [sides.includes(0), sides.includes(1)]
  }
  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.type !== 'pointerdown') return
    fingersRef.current.set(e.pointerId, at(e).x < MID ? 0 : 1)
    hold()
    if (phase === 'run') setMoved(true)
  }
  const release = (e: PointerEvent<HTMLCanvasElement>) => {
    fingersRef.current.delete(e.pointerId)
    hold()
  }

  return (
    <GameShell
      name="pricing"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.balls}
        </span>
      }
      canvasClass="touch-none"
      onAim={aim}
      onRelease={release}
      onExit={onExit}
    />
  )
}
