'use client'

import { useCallback, useRef, type PointerEvent } from 'react'
import { age, bake, bestScore, useArrows } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/datasets-game'
import { clamp } from 'lib/game'
import {
  BELT,
  BROKEN_FROM,
  CELL,
  cellsAt,
  choose,
  COLS,
  CRATE,
  fullWith,
  grab,
  linesFor,
  newGame,
  placeFor,
  SLY_FROM,
  SMALL,
  step,
  type Game,
  type Happened,
  type Piece,
} from 'lib/datasets-game'
import { label, MONO, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import {
  BELT_PARTS,
  BIN,
  BIN_PARTS,
  box,
  CRATE_PARTS,
  HIGH,
  LIP,
  page,
  PAINT,
  SHELF_PARTS,
  SLOTS,
  WIDE,
} from './packing'
import { CREAM, GOLD, LINE, RED } from './paint'

/*
 * Pack It, the Datasets page's game: click the crate and build a dataset from
 * what production sends down the belt. Drag an example into the crate, or
 * click it and click where it goes; on the keyboard the arrows choose and
 * move and Space picks up and packs. Escape leaves.
 *
 * Loaded only when someone heads for the crate, so the page pays nothing for
 * it. The rules are in lib/datasets-game.ts; this draws them on a canvas over
 * the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('datasets-game', en)
const BEST = bestScore('openlit:datasets-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.version }

/** A finger covers what it holds, so it's held this far above it. */
const LIFT = 52
/** A press shorter than this, in ms, picks up without letting go. */
const TAP_MS = 220

type Fall = { piece: Piece; x: number; y: number; vy: number; age: number }
type Flash = { cells: number[]; age: number }
type Shown = View & {
  g: Game
  otter: HTMLCanvasElement
  falls: Fall[]
  flashes: Flash[]
  /** The version on its way to the shelf. */
  flying: { n: number; age: number } | null
  hop: number
}

/** How far each cell of the crate is from its corner. */
const cellAt = (i: number) =>
  [CRATE.x + (i % COLS) * CELL, CRATE.y + Math.floor(i / COLS) * CELL] as const
const middle = (cells: number[]) => {
  const at = cells.map(cellAt)
  const mean = (k: 0 | 1) => at.reduce((n, p) => n + p[k], 0) / at.length + CELL / 2
  return [mean(0), mean(1)] as const
}

function drawPiece(rect: Rect, g: Game, p: Piece, x: number, y: number, s: number) {
  for (const [c, r] of p.cells)
    for (const part of page(
      x + (c - p.w / 2) * s,
      y + (r - p.h / 2) * s,
      s,
      p.paint,
      p.broken,
      p.broken && g.version < SLY_FROM
    ))
      rect(...part)
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, picked: number | null) {
  const { g, still } = v
  const blink = still || Math.floor(g.time * 7) % 2 > 0
  for (const part of SHELF_PARTS) rect(...part)
  drawShelf(ctx, rect, v)

  for (const part of BELT_PARTS) rect(...part)
  // The belt runs.
  if (!still)
    for (let i = 0; i < 21; i++)
      rect(BELT.x0 - 24 + ((i * 30 + g.time * 44) % 620), BELT.y + 1, 8, 3, CREAM)
  for (const p of g.belt) {
    const y = BELT.y - (p.h * SMALL) / 2
    const near = !p.broken && p.x > BELT.x1 - 110
    if (p.id === picked || (near && blink)) {
      const [w, h] = [p.w * SMALL + 10, p.h * SMALL + 10]
      rect(p.x - w / 2, y - h / 2, w, h, p.id === picked ? CREAM : RED)
    }
    drawPiece(rect, g, p, p.x, y, SMALL)
  }
  for (const f of v.falls) drawPiece(rect, g, f.piece, f.x, f.y, SMALL)
  for (const part of BIN_PARTS) rect(...part)

  for (const part of CRATE_PARTS) rect(...part)
  g.crate.forEach((paint, i) => {
    if (paint < 0) return
    const [x, y] = cellAt(i)
    for (const part of page(x, y, CELL, paint)) rect(...part)
  })
  // Its version, and how many lines it still needs.
  ctx.font = `700 14px ${MONO}`
  ctx.textAlign = 'left'
  ctx.fillStyle = CREAM
  ctx.fillText(`v${g.version}`, CRATE.x, LIP.y + 15)
  const need = linesFor(g.version)
  for (let i = 0; i < need; i++) {
    rect(CRATE.x + 40 + i * 20, LIP.y + 5, 16, 10, LINE)
    if (i < g.lines) rect(CRATE.x + 42 + i * 20, LIP.y + 7, 12, 6, GOLD)
  }
  ctx.textAlign = 'center'

  const { held } = g
  const at = placeFor(g)
  if (held && at) {
    const cells = cellsAt(held.piece, at.col, at.row)
    const full = held.piece.broken ? [] : fullWith(g.crate, cells).flat()
    ctx.globalAlpha = blink ? 0.55 : 0.3
    for (const i of full) rect(...cellAt(i), CELL, CELL, CREAM)
    ctx.globalAlpha = 0.55
    for (const i of cells) rect(...cellAt(i), CELL, CELL, PAINT[held.piece.paint][1])
    ctx.globalAlpha = 1
  }
  for (const f of v.flashes) {
    ctx.globalAlpha = 1 - f.age
    for (const i of f.cells) {
      const [x, y] = cellAt(i)
      const s = CELL * (1 - f.age * 0.6)
      rect(x + (CELL - s) / 2, y + (CELL - s) / 2, s, s, CREAM)
    }
    ctx.globalAlpha = 1
  }

  const [w, h] = [v.otter.width * 4, v.otter.height * 4]
  const up = still ? 0 : Math.sin(Math.min(1, v.hop) * Math.PI) * 14
  ctx.drawImage(v.otter, 986 - w / 2, 300 - h - up, w, h)
  if (held) drawPiece(rect, g, held.piece, held.x, held.y, CELL)
}

/** The last four versions saved, the newest arriving from the crate. */
function drawShelf(ctx: CanvasRenderingContext2D, rect: Rect, { g, flying, still }: Shown) {
  const first = Math.max(1, g.version - SLOTS.length)
  for (let n = first; n < g.version; n++) {
    let [x, y]: [number, number] = [...SLOTS[(n - 1) % SLOTS.length]]
    if (flying?.n === n && !still) {
      const t = flying.age
      x += (CRATE.x + WIDE / 2 - x) * (1 - t)
      y += (CRATE.y + HIGH / 2 - y) * (1 - t) - Math.sin(t * Math.PI) * 60
    }
    for (const part of box(x, y)) rect(...part)
    ctx.font = `700 14px ${MONO}`
    ctx.fillStyle = LINE
    ctx.fillText(`v${n}`, x, y - 13)
  }
}

export default function DatasetsGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  /** The example the keyboard has chosen on the belt. */
  const pickedRef = useRef<number | null>(null)
  const pressedAt = useRef(0)
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const v: Shown = Object.assign(view, {
        ...{ g, otter: bake('otter'), falls: [], flashes: [], flying: null, hop: 1 },
      })
      const show = (e: Happened) => {
        if (e.type === 'packed') {
          const [x, y] = middle(cellsAt(e.piece, e.col, e.row))
          fx.burst(x, y, PAINT[e.piece.paint][1], 6, 130)
          fx.thump(2)
          v.hop = 0
        } else if (e.type === 'lines') {
          v.flashes.push({ cells: e.cells, age: 0 })
          e.cells.forEach((i, k) => {
            const [x, y] = cellAt(i)
            fx.burst(x + CELL / 2, y + CELL / 2, PAINT[e.paints[k]][0], 2, 260)
          })
          const [x, y] = middle(e.cells)
          const text = `${fmt.usdSigned(e.amount)}${e.streak > 1 ? ` ×${e.streak}` : ''}`
          fx.pop(x, y, text, GOLD, 20 + e.n * 5)
          fx.thump(3 + e.n * 3, 0.05 * e.n)
        } else if (e.type === 'version') {
          v.flying = { n: e.n, age: 0 }
          const x = CRATE.x + WIDE / 2
          fx.pop(x, CRATE.y + 60, t.version(`v${e.n}`), CREAM, 26)
          fx.pop(x, CRATE.y + 92, fmt.usdSigned(e.amount), GOLD, 24)
          fx.burst(x, CRATE.y + HIGH / 2, GOLD, 26, 420)
          const n = e.n + 1
          view.news(n, n === BROKEN_FROM ? t.broken : n === SLY_FROM ? t.sly : '')
        } else if (e.type === 'binned' || e.type === 'lost') {
          const p = e.piece
          v.falls.push({
            piece: p,
            x: BELT.x1 + 10,
            y: BELT.y - (p.h * SMALL) / 2,
            vy: -90,
            age: 0,
          })
          if (e.type === 'binned') fx.pop(BIN.x + BIN.w / 2, BIN.y - 14, fmt.usdSigned(5), GOLD, 15)
          else {
            fx.pop(BIN.x + BIN.w / 2 - 20, BIN.y - 14, t.lost, RED, 17)
            fx.thump(8)
          }
        } else if (e.type === 'spoiled') {
          fx.pop(e.x, e.y, t.spoiled, RED, 22)
          fx.burst(e.x, e.y, RED, 16, 300)
          fx.thump(9, 0.06)
        }
      }
      const move = (dt: number) => {
        v.hop += dt * 4
        for (const f of v.falls) {
          f.x += 55 * dt
          f.vy += 900 * dt
          f.y += f.vy * dt
        }
        age(v.falls, (f) => (f.age += dt * 1.9))
        age(v.flashes, (f) => (f.age += dt * 3.4))
        if (v.flying && (v.flying.age += dt * 1.6) >= 1) v.flying = null
      }
      return {
        ...{ show, move },
        draw(ctx: CanvasRenderingContext2D, rect: Rect) {
          draw(ctx, rect, v, pickedRef.current)
          if (g.streak > 1) label(ctx, `×${g.streak}`, CRATE.x + WIDE - 14, LIP.y + 15, 15, GOLD)
        },
        read: () => ({ count: g.lives, low: g.lives < 2 }),
      }
    },
    [locale, t]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell

  const move = useCallback(
    (dx: number, dy: number) => {
      const g = gameRef.current
      if (!g || phase !== 'run') return
      setMoved(true)
      if (g.held) {
        g.held.x = clamp(g.held.x + dx * CELL, CRATE.x, CRATE.x + WIDE)
        g.held.y = clamp(g.held.y + dy * CELL, CRATE.y, CRATE.y + HIGH)
        return
      }
      // The next one along, from the one nearest the bin.
      const line = [...g.belt].sort((a, b) => a.x - b.x)
      const now = line.findIndex((p) => p.id === pickedRef.current)
      const to = now < 0 ? line.length - 1 : clamp(now + dx, 0, line.length - 1)
      pickedRef.current = line[to]?.id ?? null
    },
    [gameRef, phase, setMoved]
  )
  const press = useCallback(() => {
    const g = gameRef.current
    if (!g || phase !== 'run') return act()
    if (g.held) {
      g.drop = true
      return
    }
    choose(g, pickedRef.current)
    pickedRef.current = null
    setMoved(true)
  }, [gameRef, phase, act, setMoved])
  useArrows(seen, move, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    const { x, y: under } = at(e)
    const y = e.pointerType === 'mouse' ? under : under - LIFT
    if (e.type === 'pointerdown' && phase === 'run') {
      pickedRef.current = null
      // Already in hand: this press says where it goes.
      if (!g.held && grab(g, x, under)) {
        pressedAt.current = performance.now()
        setMoved(true)
      }
    }
    if (g.held) Object.assign(g.held, { x, y })
  }
  const release = () => {
    const g = gameRef.current
    if (g?.held && performance.now() - pressedAt.current > TAP_MS) g.drop = true
  }

  return (
    <GameShell
      name="datasets"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.lives}
        </span>
      }
      canvasClass="touch-none cursor-grab active:cursor-grabbing"
      onAim={aim}
      onRelease={release}
      onExit={onExit}
    />
  )
}
