'use client'

import { useCallback, useRef, type PointerEvent } from 'react'
import { age, bake, bestScore, useArrows } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/data-sources-game'
import scenesEn from '@/locales/en/ui/data-sources'
import { clamp } from 'lib/game'
import {
  COLS,
  GRID,
  newGame,
  ROWS,
  step,
  TILE,
  timesFor,
  trace,
  turnTile,
  TWO_FROM,
  type Game,
  type Happened,
  type Leg,
} from 'lib/data-sources-game'
import { MONO, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, LINE, RED } from './paint'
import { BOARD, inside, PIPE, SIGNALS, spot, STORES, TANK, tank, TOWER, TOWER_PARTS } from './pipes'

/*
 * Hook-Up, the Data sources page's game: click the pipes and connect each
 * store to OpenLIT's tower as it asks. A click or a tap turns a pipe; on the
 * keyboard the arrows choose one and Space turns it. Escape leaves.
 *
 * Loaded only when someone heads for the pipes, so the page pays nothing for
 * it. The rules are in lib/data-sources-game.ts; this draws them on a canvas
 * over the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('data-sources-game', en)
const SCENE = words('data-sources', scenesEn)
const BEST = bestScore('openlit:data-sources-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.wave }

/** Someone's place on the board: the pipe under the mouse, or the one the arrows chose. */
type Place = { i: number; keys: boolean }
type Shown = View & {
  g: Game
  otter: HTMLCanvasElement
  /** Quarter turns still to go in each pipe's picture. */
  spins: Map<number, number>
  /** How lit each of the tower's screens still is. */
  screens: number[]
  /** The ways just read, fading. */
  glows: { legs: Leg[]; ink: string; age: number }[]
  hop: number
  words: { signals: string[]; copies: string }
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, place: Place | null) {
  const { g, still } = v
  for (const part of BOARD) rect(...part)

  if (place) {
    const [x, y] = spot(place.i)
    ctx.globalAlpha = place.keys ? 1 : 0.3
    rect(x - TILE / 2, y - TILE / 2, TILE, TILE, place.keys ? GOLD : CREAM)
    ctx.globalAlpha = 1
    rect(x - TILE / 2 + 3, y - TILE / 2 + 3, TILE - 6, TILE - 6, '#262633')
  }
  g.tiles.forEach((tile, i) => {
    const [x, y] = spot(i)
    const fresh = still ? 1 : Math.min(1, (g.time - tile.at) * 5)
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(((tile.turn - (v.spins.get(i) ?? 0)) * Math.PI) / 2)
    if (fresh < 1) ctx.scale(0.5 + fresh / 2, 0.5 + fresh / 2)
    for (const part of PIPE[tile.kind]) rect(...part)
    ctx.restore()
  })

  const fill = (legs: Leg[], ink: string, share = () => 1) => {
    for (const leg of legs) {
      const [x, y] = spot(leg.i)
      const k = share()
      const parts = [inside(leg.from, Math.min(1, k * 2), ink, true)]
      if (k > 0.5) parts.push(inside(leg.to, k * 2 - 1, ink, false))
      for (const [a, b, w, h, of] of parts) rect(x + a, y + b, w, h, of)
    }
  }
  for (const { legs, ink, age } of v.glows) {
    ctx.globalAlpha = 1 - age
    fill(legs, age < 0.4 ? CREAM : ink)
    ctx.globalAlpha = 1
  }
  for (const r of g.readings) {
    const { ink } = STORES[r.store]
    // How far the pipes lead already.
    const { legs } = trace(g, r)
    ctx.globalAlpha = 0.42
    fill(
      legs.filter((l) => v.spins.get(l.i) === undefined),
      ink
    )
    ctx.globalAlpha = 1
    fill(r.done.slice(0, -1), ink)
    fill(r.done.slice(-1), ink, () => Math.min(1, r.into))
  }
  g.tiles.forEach(({ signal }, i) => {
    if (signal < 0) return
    const [x, y] = spot(i)
    const s = still ? 13 : 13 + Math.sin(g.time * 5 + i) * 1.2
    rect(x - s, y - s, s * 2, s * 2, LINE)
    rect(x - s + 3, y - s + 3, s * 2 - 6, s * 2 - 6, SIGNALS[signal])
    drawSignal(rect, signal, x, y)
  })
  drawStores(ctx, rect, v)
  drawTower(ctx, rect, v)
}

/** Traces step down, metrics rise, logs are lines. */
function drawSignal(rect: Rect, signal: number, x: number, y: number) {
  for (const i of [0, 1, 2]) {
    if (signal === 0) rect(x - 7 + i * 3, y - 6 + i * 5, 8, 3, LINE)
    else if (signal === 1) rect(x - 7 + i * 5, y + 2 - i * 4, 4, 5 + i * 4, LINE)
    else rect(x - 7, y - 6 + i * 5, i === 1 ? 9 : 14, 3, LINE)
  }
}

function drawStores(ctx: CanvasRenderingContext2D, rect: Rect, { g, phone, still }: Shown) {
  STORES.forEach(({ name, ink }, row) => {
    const r = g.readings.find((x) => x.store === row)
    const y = GRID.y + row * TILE + (TILE - TANK.h) / 2
    const left = r ? r.wait / r.full : 0
    const hurry = left < 0.35
    const blink = still || Math.floor(g.time * (hurry ? 9 : 3)) % 2 > 0
    if (r && blink) rect(TANK.x - 4, y - 4, TANK.w + 8, TANK.h + 8, hurry ? RED : CREAM)
    ctx.globalAlpha = r ? 1 : 0.45
    for (const part of tank(row, ink)) rect(...part)
    ctx.font = `700 ${phone ? 16 : 13}px ${MONO}`
    ctx.fillStyle = r ? CREAM : '#b0aaa0'
    ctx.fillText(name, TANK.x + TANK.w / 2, y + 32, TANK.w - 26)
    ctx.globalAlpha = 1
    if (!r || r.joined) return
    rect(TANK.x + 4, y + TANK.h - 13, TANK.w - 8, 10, LINE)
    rect(TANK.x + 6, y + TANK.h - 11, (TANK.w - 12) * left, 6, hurry ? RED : CREAM)
  })
}

function drawTower(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { phone, still } = v
  const mid = TOWER.x + TOWER.w / 2
  const wide = TOWER.w - 28
  for (const part of TOWER_PARTS) rect(...part)
  ctx.font = `700 ${phone ? 17 : 15}px ${MONO}`
  ctx.fillStyle = '#ffb066'
  ctx.fillText('OPENLIT', mid, TOWER.top + 26, wide)
  ctx.font = `700 ${phone ? 15 : 13}px ${MONO}`
  TOWER.screens.forEach((y, i) => {
    const lit = v.screens[i] > 0
    if (lit) rect(TOWER.x + 13, y + 2, TOWER.w - 26, 21, SIGNALS[i])
    ctx.fillStyle = lit ? LINE : '#8d8a94'
    ctx.fillText(v.words.signals[i], mid, y + 18, wide)
  })
  ctx.font = `700 ${phone ? 14 : 11}px ${MONO}`
  ctx.fillStyle = '#b0aaa0'
  ctx.fillText(v.words.copies, mid, TOWER.copies + 19, wide)
  ctx.font = `700 26px ${MONO}`
  ctx.fillStyle = '#c6f24e'
  ctx.fillText('0', mid, TOWER.copies + 47)
  const [w, h] = [v.otter.width * 3, v.otter.height * 3]
  const up = still ? 0 : Math.sin(Math.min(1, v.hop) * Math.PI) * 16
  ctx.drawImage(v.otter, mid - w / 2, 300 - h - up, w, h)
}

export default function DataSourcesGame({
  locale,
  onExit,
}: {
  locale: Locale
  onExit: () => void
}) {
  const t = COPY[locale]
  const scene = SCENE[locale]
  const placeRef = useRef<Place | null>(null)
  const viewRef = useRef<Shown>(null)
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const v: Shown = Object.assign(view, {
        ...{ g, otter: bake('otter'), spins: new Map(), screens: [0, 0, 0], glows: [], hop: 1 },
        words: { signals: scene.signals, copies: scene.copies },
      })
      viewRef.current = v
      const show = (e: Happened) => {
        if (e.type === 'joined') {
          const r = g.readings.find((x) => x.store === e.store)
          if (!r) return
          const legs = [...r.done, ...trace(g, r).legs]
          v.glows.push({ legs, ink: STORES[e.store].ink, age: 0 })
          const [x, y] = spot(legs[legs.length >> 1].i)
          fx.pop(x, y, t.joined, CREAM, 22)
          fx.thump(3)
        } else if (e.type === 'signal') {
          const [x, y] = spot(e.i)
          v.screens[e.signal] = 1.6
          fx.burst(x, y, SIGNALS[e.signal], 8, 200)
        } else if (e.type === 'read') {
          const y = GRID.y + (e.row + 0.5) * TILE
          const text = `${fmt.usdSigned(e.amount)}${e.times > 1 ? ` ×${e.times}` : ''}`
          fx.pop(TOWER.x - 46, y - 10, text, GOLD, 22 + e.times * 2)
          fx.burst(TOWER.x, y, STORES[e.store].ink, 18, 330)
          fx.thump(5, 0.05)
          v.hop = 0
        } else if (e.type === 'spilled') {
          const [x, y] = e.i < 0 ? [GRID.x, GRID.y + (e.store + 0.5) * TILE] : spot(e.i)
          fx.burst(x, y, STORES[e.store].ink, 26, 380)
          fx.pop(x + 20, y, t.spilled, RED, 24)
          fx.thump(10, 0.08)
        } else if (e.type === 'wave') view.news(e.n, e.n === TWO_FROM ? t.two : '')
      }
      const move = (dt: number) => {
        v.hop += dt * 3
        for (const [i, left] of v.spins) {
          if (left > dt * 9) v.spins.set(i, left - dt * 9)
          else v.spins.delete(i)
        }
        v.screens.forEach((s, i) => (v.screens[i] = Math.max(0, s - dt)))
        age(v.glows, (e) => (e.age += dt * 1.8))
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v, placeRef.current),
        read: () => ({ count: g.lives, low: g.lives < 2, times: timesFor(g.streak) }),
      }
    },
    [locale, t, scene]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell

  const turn = useCallback(
    (i: number) => {
      const g = gameRef.current
      if (!g || !turnTile(g, i)) return
      setMoved(true)
      const spins = viewRef.current?.still ? null : viewRef.current?.spins
      spins?.set(i, (spins.get(i) ?? 0) + 1)
    },
    [gameRef, setMoved]
  )
  const move = useCallback((dx: number, dy: number) => {
    const now = placeRef.current?.i ?? COLS + 3
    const col = clamp((now % COLS) + dx, 0, COLS - 1)
    const row = clamp(Math.floor(now / COLS) + dy, 0, ROWS - 1)
    placeRef.current = { i: row * COLS + col, keys: true }
  }, [])
  const press = useCallback(() => {
    if (phase !== 'run') return act()
    if (!placeRef.current) move(0, 0)
    else turn(placeRef.current.i)
  }, [phase, act, move, turn])
  useArrows(seen, move, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = at(e)
    const [col, row] = [Math.floor((x - GRID.x) / TILE), Math.floor((y - GRID.y) / TILE)]
    const on = col >= 0 && row >= 0 && col < COLS && row < ROWS
    const i = row * COLS + col
    placeRef.current = on && e.pointerType === 'mouse' ? { i, keys: false } : null
    if (on && e.type === 'pointerdown' && phase === 'run') turn(i)
  }

  return (
    <GameShell
      name="data-sources"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.lives}
        </span>
      }
      canvasClass="touch-none cursor-pointer"
      onAim={aim}
      onExit={onExit}
    />
  )
}
