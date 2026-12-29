'use client'

import { useCallback, type PointerEvent } from 'react'
import { bake, bestScore, useSteering } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/experiments-game'
import { clamp } from 'lib/game'
import {
  GREY_FROM,
  LOST,
  newGame,
  roadY,
  SIZES,
  step,
  stretchAt,
  timesAt,
  type Game,
  type Happened,
} from 'lib/experiments-game'
import { label, MONO, sign, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, GREEN, LINE, NIGHT, RED, STEEL, type Part } from './paint'
import { blocks, COLORS, DIRT, DIRT_LOW, gateAt, kartOf, seatOf } from './race'

/*
 * Model Race, the Experiments page's game: click the hill and pick the model
 * that fits each stretch of road. Moving over the three models at the top, a
 * tap under one, or the arrow keys change it. Escape leaves.
 *
 * Loaded only when someone heads for the hill, so the page pays nothing for
 * it. The rules are in lib/experiments-game.ts; this draws them on a canvas
 * over the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('experiments-game', en)
const BEST = bestScore('openlit:experiments-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.level }

/** Where the kart is in the picture, and the ground its hills stand on. */
const KART = { x: 610, y: 226 }
const GROUND = 300
/** The models to pick from: three signs, each with a third of the picture under it. */
const PICK = { x: 800, y: 34, w: 118, h: 42, gap: 130 }
const pickX = (i: number) => PICK.x + (i - 1) * PICK.gap
const GREY = '#8f93a3'
const COLUMN = 6

type Shown = View & {
  g: Game
  /** The road's height the picture is level with, easing after the kart. */
  cam: number
  /** How high the kart still hops, and how fresh its change of model is. */
  hop: number
  fresh: number
  /** Seconds to the next puff of smoke. */
  puff: number
  otter: HTMLCanvasElement
  bot: HTMLCanvasElement
  t: Words
}
type Words = { sizes: readonly string[]; baseline: string }

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, frame, still, phone } = v
  const all = (squares: readonly Part[]) => {
    for (const s of squares) rect(...s)
  }
  const toX = (x: number) => KART.x + x - g.x
  const toY = (s: Game['road'][number], x: number) => KART.y + roadY(s, x) - v.cam

  // Nothing shows under the ground the hills stand on.
  ctx.save()
  ctx.beginPath()
  ctx.rect(frame.x, frame.y - 20, frame.w, GROUND - frame.y + 20)
  ctx.clip()
  // The road, in columns that move with it: its earth, then its top.
  const first = Math.floor((frame.x - KART.x + g.x) / COLUMN) * COLUMN
  const columns: [Game['road'][number], number, number, number][] = []
  for (let x = first; toX(x) < frame.x + frame.w; x += COLUMN) {
    const s = stretchAt(g.road, x)
    columns.push([s, x, toX(x), Math.round(toY(s, x) / 3) * 3])
  }
  const w = COLUMN + 0.6
  for (const [, , at, y] of columns) rect(at, y, w, GROUND - y, DIRT)
  for (const [, , at, y] of columns) rect(at, y + 40, w, GROUND - y, DIRT_LOW)
  for (const [s, x, at, y] of columns) {
    rect(at, y - 3, w, 3, LINE)
    rect(at, y, w, 10, s.grey ? GREY : COLORS[s.kind])
    if (Math.floor(x / 48) % 2) rect(at, y, w, 10, 'rgba(255, 255, 255, 0.3)')
    rect(at, y + 10, w, 3, LINE)
  }

  // A sign where the road changes: the size that fits it.
  for (const s of g.road.slice(1)) {
    const x = toX(s.at)
    if (x < frame.x - 60 || x > frame.x + frame.w + 60) continue
    const y = toY(s, s.at)
    if (s.gate) {
      all(gateAt(x, y))
      for (let i = 0; i < 24; i++) {
        const [a, b] = [i % 8, Math.floor(i / 8)]
        rect(x - 36 + a * 9, y - 127 + b * 7, 9, 7, (a + b) % 2 ? LINE : CREAM)
      }
      label(ctx, 'CI', x, y - 110, 20, GOLD)
    }
    const fill = s.grey ? GREY : COLORS[s.kind]
    rect(x - 4, y - 50, 8, 50, LINE)
    rect(x - 2, y - 50, 4, 50, STEEL)
    rect(x - 21, y - 77, 42, 34, LINE)
    rect(x - 18, y - 74, 36, 28, fill)
    if (s.grey) label(ctx, '?', x, y - 53, 20, CREAM)
    else all(blocks(s.kind, x, y - 60, LINE))
  }

  const lead = g.x - g.rival
  drawKart(ctx, rect, v, { x: g.rival, size: 1, fill: STEEL, driver: v.bot })
  const behind = toX(g.rival) < frame.x + 40
  if (!behind) {
    const s = stretchAt(g.road, g.rival)
    label(
      ctx,
      v.t.baseline,
      toX(g.rival),
      toY(s, g.rival) - 84,
      phone ? 18 : 13,
      lead < 0 ? RED : CREAM
    )
  }
  // Boosting: streaks behind the kart.
  if (g.boost > 0 && !still) {
    for (let i = 0; i < 5; i++) {
      const far = ((g.x * 1.7 + i * 61) % 170) + 40
      ctx.globalAlpha = 0.7 * (1 - far / 210)
      rect(KART.x - far - 40, KART.y - 44 + i * 9, 40, 4, i % 2 ? GOLD : CREAM)
    }
    ctx.globalAlpha = 1
  }
  drawKart(ctx, rect, v, {
    x: g.x,
    size: g.size,
    fill: COLORS[g.size],
    driver: v.otter,
    mine: true,
  })
  ctx.restore()

  // About to lose it: which way it went.
  if (-lead > LOST * 0.55 && (still || Math.floor(g.time * 7) % 2)) {
    const x = frame.x + frame.w - 40
    for (let i = 0; i < 5; i++) rect(x + i * 5, KART.y - 60 + i * 5, 6, 50 - i * 10, RED)
  }
  drawPicks(ctx, rect, v, all)
}

type Kart = { x: number; size: number; fill: string; driver: HTMLCanvasElement; mine?: boolean }

function drawKart(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, k: Kart) {
  const { g, still } = v
  const s = stretchAt(g.road, k.x)
  const slope = (roadY(s, k.x + 16) - roadY(s, k.x - 16)) / 32
  const hop = k.mine && !still ? Math.sin(v.hop * Math.PI) * 22 : 0
  const grow = k.mine && !still ? 1 + Math.sin(v.fresh * Math.PI) * 0.22 : 1
  ctx.save()
  ctx.translate(KART.x + k.x - g.x, KART.y + roadY(s, k.x) - v.cam - hop)
  // Only while it's on this stretch: the next one's slope would lift it off.
  ctx.rotate(Math.atan(clamp(slope, -0.45, 0.3)))
  ctx.scale(grow, grow)
  if (k.mine && g.boost > 0) {
    const long = 18 + (still ? 0 : Math.sin(g.time * 60) * 7)
    rect(-44 - k.size * 7 - long, -20 - k.size * 3, long, 12, RED)
    rect(-44 - k.size * 7 - long * 0.6, -18 - k.size * 3, long * 0.6, 7, GOLD)
  }
  const [w, h] = [k.driver.width * 3, k.driver.height * 3]
  ctx.drawImage(k.driver, -w / 2 - 2, -seatOf(k.size) - h + 14, w, h)
  for (const q of kartOf(k.size, k.fill)) rect(...q)
  ctx.restore()
}

/** The three models, the one in the kart lit. */
function drawPicks(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  v: Shown,
  all: (squares: readonly Part[]) => void
) {
  const { y, w, h } = PICK
  for (let i = 0; i < SIZES; i++) {
    const x = pickX(i)
    const on = v.g.size === i
    sign(rect, x - w / 2, y, w, h, on ? CREAM : COLORS[i])
    if (on) rect(x - w / 2, y, w, h, COLORS[i])
    const ink = on ? NIGHT : COLORS[i]
    all(blocks(i, x - w / 2 + 22, y + h / 2, ink))
    ctx.font = `700 ${v.phone ? 20 : 15}px ${MONO}`
    ctx.textAlign = 'left'
    ctx.fillStyle = ink
    ctx.fillText(v.t.sizes[i], x - w / 2 + 40, y + h / 2 + (v.phone ? 7 : 5), w - 46)
    ctx.textAlign = 'center'
  }
}

export default function ExperimentsGame({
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
      const v: Shown = Object.assign(view, {
        ...{ g, cam: roadY(stretchAt(g.road, g.x), g.x), hop: 0, fresh: 0, puff: 0, t },
        ...{ otter: bake('otter'), bot: bake('bot') },
      })
      const paid = (amount: number) => {
        const times = timesAt(g.streak)
        return `${fmt.usdSigned(amount)}${times > 1 ? ` ×${times}` : ''}`
      }
      const show = (e: Happened) => {
        if (e.type === 'change') {
          v.fresh = 1
          fx.burst(KART.x, KART.y - 20, COLORS[e.size], 6, 170)
        } else if (e.type === 'perfect') {
          v.hop = 1
          fx.pop(KART.x, KART.y - 104, t.perfect, CREAM, 20 + timesAt(g.streak) * 2)
          fx.pop(KART.x, KART.y - 80, paid(e.amount), GOLD, 20)
          fx.burst(KART.x - 20, KART.y - 10, GOLD, 12, 280)
          fx.thump(3 + timesAt(g.streak))
        } else if (e.type === 'done') fx.pop(KART.x + 70, KART.y - 50, paid(e.amount), GOLD, 15)
        else if (e.type === 'missed') {
          fx.pop(KART.x, KART.y - 96, e.off > 0 ? t.tooBig : t.tooSmall, RED, 24)
          fx.thump(6)
        } else if (e.type === 'burn') {
          fx.pop(KART.x - 50, KART.y - 50, fmt.usdSigned(-1), RED, 16)
          fx.burst(KART.x - 40, KART.y - 20, GOLD, 3, 170)
        } else {
          fx.pop(KART.x, KART.y - 130, e.pass ? t.pass : t.fail, e.pass ? GREEN : RED, 28)
          if (e.pass) {
            fx.pop(KART.x, KART.y - 156, fmt.usdSigned(e.amount), GOLD, 20)
            fx.burst(KART.x, KART.y - 80, GREEN, 20, 360)
          }
          view.news(e.n, e.n === GREY_FROM ? t.grey : '')
        }
      }
      const move = (dt: number) => {
        v.cam += (roadY(stretchAt(g.road, g.x), g.x) - v.cam) * Math.min(1, dt * 6)
        v.hop = Math.max(0, v.hop - dt * 3)
        v.fresh = Math.max(0, v.fresh - dt * 5)
        // Struggling, it smokes.
        v.puff -= dt
        if (g.wrong < 0.25 || v.puff > 0) return
        v.puff = 0.12
        fx.burst(KART.x - 42, KART.y - 8, '#b9bcc6', 2, 110)
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => {
          const lead = Math.round((g.x - g.rival) / 10)
          return { count: lead, low: lead < 0, times: timesAt(g.streak) }
        },
      }
    },
    [locale, t]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell

  const steer = useCallback(
    (dir: number) => {
      const g = gameRef.current
      if (!g || !dir || phase !== 'run') return
      g.ask = clamp((g.ask ?? g.size) + dir, 0, SIZES - 1)
      setMoved(true)
    },
    [gameRef, phase, setMoved]
  )
  useSteering(seen, steer, act, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g || phase !== 'run') return
    g.ask = clamp(Math.round((at(e).x - PICK.x) / PICK.gap) + 1, 0, SIZES - 1)
    if (g.ask !== g.size) setMoved(true)
  }

  return (
    <GameShell
      name="experiments"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.lead}
        </span>
      }
      canvasClass="touch-none cursor-pointer"
      onAim={aim}
      onExit={onExit}
    />
  )
}
