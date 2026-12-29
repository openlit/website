'use client'

import { useCallback, type PointerEvent } from 'react'
import { age, bake, bestScore, useSteering } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/improvements-game'
import sceneEn from '@/locales/en/ui/improvements'
import { clamp } from 'lib/game'
import {
  costOf,
  hitsFor,
  leaking,
  newGame,
  SHAKY_FROM,
  step,
  TANK,
  worst,
  type Game,
  type Happened,
  type Leak,
} from 'lib/improvements-game'
import { label, MONO, sign, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, GREEN, LINE, NIGHT, ORANGE, RED, STEEL, type Part } from './paint'
import { CRADLE, crack, FEET, goldAt, PLATE, RAIL, spray, TANK_BACK, TANK_FRONT } from './tank'

/*
 * Leak Patrol, the Improvements page's game: click the tank and patch the
 * waste, costliest first. The mouse, a finger or the arrow keys move the
 * cradle; holding down, or tapping Space, hammers. Escape leaves.
 *
 * Loaded only when someone heads for the tank, so the page pays nothing for
 * it. The rules are in lib/improvements-game.ts; this draws them on a canvas
 * over the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('improvements-game', en)
const SCENE = words('improvements', sceneEn)
const BEST = bestScore('openlit:improvements-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.wave }
/** The meter beside the tank. */
const METER = { x: 962, y: 62, w: 180, h: 104 }
/** On a phone a finger covers what it's on, so the hammer lands above it. */
const FINGER = 34

type Ring = { x: number; y: number; age: number; fill: string }
type Shown = View & {
  g: Game
  /** 1 as the hammer falls, then lifting. */
  swing: number
  /** How hard each leak was just hit, by id. */
  hits: Map<number, number>
  rings: Ring[]
  /** The gold as drawn, easing to what's there. */
  level: number
  otter: HTMLCanvasElement
  names: string[]
  t: { tank: string; next: string }
  usd: (n: number) => string
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still, phone } = v
  const boxes = (list: readonly Part[], x = 0, y = 0) => {
    for (const [dx, dy, w, h, fill] of list) rect(x + dx, y + dy, w, h, fill)
  }
  const top = worst(g)
  const blink = still || Math.floor(g.time * 6) % 2 > 0

  boxes(TANK_BACK)
  boxes(goldAt(v.level))
  // The surface laps a little.
  const y0 = TANK.floor - (TANK.floor - TANK.top) * v.level
  if (!still && v.level > 0.02)
    for (let x = TANK.x0; x < TANK.x1; x += 20)
      rect(x, y0 - 3 - Math.sin(g.time * 3 + x * 0.03) * 3, 20, 4, '#ffe9a8')

  for (const l of g.leaks) {
    if (!leaking(l)) continue
    const s = 0.55 + l.size * 0.75
    boxes(crack(s), l.x, l.y)
    boxes(spray(still ? 0.4 : g.time, 0.3 + l.size, l.id), l.x, l.y)
  }
  for (const l of g.leaks) {
    if (leaking(l)) continue
    const jump = l.shaky && l.done > 0.4 && !still ? Math.sin(g.time * 55) * 3 : 0
    ctx.globalAlpha = l.shaky ? 1 : clamp((2.5 - l.done) * 2, 0, 1)
    boxes(PLATE, l.x + jump, l.y)
    if (l.shaky && l.done > 0.4) {
      boxes(spray(g.time, 0.2, l.id), l.x + jump, l.y + 12)
      label(ctx, '!', l.x + jump, l.y + 10, 28, blink ? RED : CREAM)
    } else if (!l.shaky && l.done > 1.1) tick(rect, l.x, l.y)
    ctx.globalAlpha = 1
  }
  boxes(TANK_FRONT)

  for (const e of v.rings) {
    ctx.globalAlpha = 1 - e.age
    ctx.strokeStyle = e.fill
    ctx.lineWidth = 9 * (1 - e.age) + 2
    ctx.beginPath()
    ctx.arc(e.x, e.y, 18 + e.age * 46, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.globalAlpha = 1

  drawCradle(ctx, rect, v, boxes)
  for (const l of g.leaks) if (leaking(l) && l !== top) drawTag(ctx, rect, v, l, false)
  if (top) drawTag(ctx, rect, v, top, true)

  // How much is left, and what the costliest leak is.
  const { x, y, w, h } = METER
  const low = g.level < 0.3
  sign(rect, x, y, w, h, low && blink ? RED : ORANGE)
  ctx.textAlign = 'left'
  ctx.font = `700 ${phone ? 15 : 12}px ${MONO}`
  ctx.fillStyle = '#b0aaa0'
  ctx.fillText(v.t.tank, x + 12, y + 22, w - 24)
  rect(x + 12, y + 30, w - 24, 14, '#26252f')
  rect(x + 12, y + 30, (w - 24) * v.level, 14, low ? RED : GOLD)
  ctx.fillStyle = '#b0aaa0'
  ctx.fillText(v.t.next, x + 12, y + 66, w - 24)
  if (top) {
    ctx.font = `700 ${phone ? 17 : 14}px ${MONO}`
    ctx.fillStyle = CREAM
    ctx.fillText(v.names[top.kind], x + 12, y + 90, w - 24)
  }
  ctx.textAlign = 'center'
}

/** A green tick: the fix was checked, and holds. */
function tick(rect: Rect, x: number, y: number) {
  rect(x - 13, y - 11, 26, 22, GREEN)
  for (const [dx, dy] of [
    [-9, 0],
    [-5, 4],
    [-1, 0],
    [3, -4],
    [6, -8],
  ])
    rect(x + dx, y + dy, 5, 5, CREAM)
}

/** What a leak costs, over it, and how much hammering it still needs. The costliest has an orange tag. */
function drawTag(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, l: Leak, top: boolean) {
  const size = (v.phone ? 19 : 15) * (top ? 1.15 : 1)
  const text = v.usd(costOf(l))
  ctx.font = `700 ${size}px ${MONO}`
  const w = ctx.measureText(text).width + 12
  const hit = v.hits.get(l.id) ?? 0
  const y = l.y - 24 - (v.still ? 0 : hit * 5)
  rect(l.x - w / 2 - 3, y - size - 3, w + 6, size + 10, LINE)
  rect(l.x - w / 2, y - size, w, size + 4, top ? ORANGE : NIGHT)
  ctx.fillStyle = top ? LINE : GOLD
  ctx.fillText(text, l.x, y - 1)
  const need = hitsFor(l)
  if (!l.hits) return
  const each = Math.min(9, 44 / need)
  for (let i = 0; i < need; i++) {
    const x = l.x + (i - need / 2) * each
    rect(x, l.y + 18, each, 8, LINE)
    if (i < l.hits) rect(x + 1, l.y + 20, each - 2, 4, GREEN)
  }
}

type Boxes = (list: readonly Part[], x?: number, y?: number) => void

/** The otter in its cradle, its hammer over (x, y). */
function drawCradle(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, boxes: Boxes) {
  const { g, otter } = v
  const { x, y } = g
  for (const dx of [-62, -12]) {
    rect(x + dx - 1, RAIL + 8, 5, y + 20 - RAIL, LINE)
    rect(x + dx, RAIL + 8, 3, y + 20 - RAIL, CREAM)
  }
  rect(x - 70, RAIL - 4, 70, 14, LINE)
  rect(x - 67, RAIL - 1, 64, 8, ORANGE)
  const [w, h] = [otter.width * 3, otter.height * 3]
  ctx.drawImage(otter, x + FEET.x - w / 2, y + FEET.y - h, w, h)
  boxes(CRADLE, x, y)
  // The hammer turns about the otter's hand, and lies on the leak at the bottom of its swing.
  ctx.save()
  ctx.translate(x - 22, y + 12)
  ctx.rotate(v.still ? -0.35 : -0.95 + v.swing * 1.05)
  rect(-4, -6, 30, 9, LINE)
  rect(-2, -4, 28, 5, '#a8713f')
  rect(16, -19, 20, 34, LINE)
  rect(19, -16, 14, 28, STEEL)
  rect(19, -16, 14, 6, '#c3c8d2')
  ctx.restore()
}

export default function ImprovementsGame({
  locale,
  onExit,
}: {
  locale: Locale
  onExit: () => void
}) {
  const t = COPY[locale]
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const names = SCENE[locale].waste(fmt)
      const v: Shown = Object.assign(view, {
        ...{ g, swing: 0, hits: new Map(), rings: [], level: g.level },
        ...{ names, t, otter: bake('otter'), usd: (n: number) => fmt.usd(n) },
      })
      const show = (e: Happened) => {
        if (e.type === 'swing') v.swing = 1
        else if (e.type === 'clang') {
          v.hits.set(e.id, 1)
          fx.burst(e.x, e.y, CREAM, 5, 190)
          fx.thump(2.5)
        } else if (e.type === 'patched') {
          const text = `${fmt.usdSigned(e.amount)}${e.combo > 1 ? ` ×${e.combo}` : ''}`
          const x = clamp(e.x, TANK.x0 + 70, TANK.x1 - 70)
          fx.pop(x, e.y - 40, names[e.kind], CREAM, 15)
          fx.pop(x, e.y - 8, text, GOLD, 19 + e.combo * 2)
          fx.burst(e.x, e.y, GOLD, 10 + e.combo * 3, 300)
          v.rings.push({ x: e.x, y: e.y, age: 0, fill: e.top ? ORANGE : CREAM })
          fx.thump(5, e.top ? 0.05 : 0)
        } else if (e.type === 'held') fx.burst(e.x, e.y, GREEN, 6, 130)
        else if (e.type === 'burst') {
          fx.burst(e.x, e.y, RED, 14, 280)
          fx.pop(e.x, e.y - 20, t.undone, RED, 17)
          fx.thump(6)
        } else if (e.type === 'open') fx.burst(e.x, e.y, GOLD, 5, 140)
        else if (e.type === 'wave') {
          fx.thump(6)
          view.news(e.n, e.n === SHAKY_FROM ? t.shaky : e.n === 2 ? t.costliest : '')
        }
      }
      const move = (dt: number) => {
        v.swing = Math.max(0, v.swing - dt * 7)
        v.level += (g.level - v.level) * Math.min(1, dt * 7)
        for (const [id, h] of v.hits) {
          if (h > dt * 6) v.hits.set(id, h - dt * 6)
          else v.hits.delete(id)
        }
        age(v.rings, (e) => (e.age += dt * 2.8))
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.fixed, times: g.combo }),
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
  const climb = useCallback(
    (dir: number) => {
      const g = gameRef.current
      if (!g) return
      g.climb = dir
      if (!dir) return
      g.target = null
      setMoved(true)
    },
    [gameRef, setMoved]
  )
  const press = useCallback(() => {
    if (phase === 'run' && gameRef.current) gameRef.current.hit = true
    else act()
  }, [gameRef, phase, act])
  useSteering(seen, steer, press, onExit, climb)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    const { x, y } = at(e)
    g.target = { x, y: e.pointerType === 'touch' ? y - FINGER : y }
    if (e.type !== 'pointerdown' || phase !== 'run') return
    setMoved(true)
    g.hit = true
    g.hold = true
  }
  const release = () => {
    if (gameRef.current) gameRef.current.hold = false
  }

  return (
    <GameShell
      name="improvements"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.fixed}
        </span>
      }
      canvasClass="touch-none"
      onAim={aim}
      onRelease={release}
      onExit={onExit}
    />
  )
}
