'use client'

import { useCallback, type PointerEvent } from 'react'
import { age, bake, bestScore, useArrows } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/alerts-game'
import {
  CLOSE_FROM,
  COLUMNS,
  HATS_FROM,
  HEIGHT,
  newGame,
  step,
  type Game,
  type Happened,
} from 'lib/alerts-game'
import { clamp } from 'lib/game'
import { label, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, ORANGE, RED, STEEL } from './paint'
import { AGENTS, CHART, chartOf, columnOf, columnX, footOf, lineOf, MALLET } from './spend'

/*
 * Whack-a-Spike, the Alerts page's game: click the chart, then hit each column
 * of spend as it crosses the alert line. The mouse, a finger, or the left and
 * right arrows and Space. Escape leaves.
 *
 * Loaded only when someone heads for the chart, so the page pays nothing for
 * it. The rules are in lib/alerts-game.ts; this draws them.
 */

const COPY = words('alerts-game', en)
const BEST = bestScore('openlit:whack-a-spike-best')
const RULES = { newGame, step, wave: (g: Game) => g.wave }
const BOARD = chartOf(COLUMNS)
const FOOT = footOf(COLUMNS)
const WIDE = COLUMNS * CHART.pitch
const LINE_Y = CHART.floor - HEIGHT.line

type Ring = { x: number; y: number; age: number; fill: string }
type Shown = View & {
  g: Game
  /** The otter, on top of its column, and how far through a leap to another. */
  x: number
  y: number
  leap: number
  /** The mallet's swing, 1 as it lands. */
  swing: number
  /** How squashed each column is by a hit. */
  hits: number[]
  rings: Ring[]
  otter: HTMLCanvasElement
  alert: string
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still, phone } = v
  const { floor } = CHART
  const blink = still || Math.floor(g.time * 8) % 2 > 0
  const firing = g.columns.some((c) => c.state === 'spike' && c.h >= HEIGHT.line)
  for (const part of BOARD) rect(...part)
  if (g.rush > 0) {
    ctx.globalAlpha = still ? 0.12 : 0.1 + Math.sin(g.time * 10) * 0.05
    rect(CHART.x, CHART.y, WIDE, floor - CHART.y, GOLD)
    ctx.globalAlpha = 1
  }
  ctx.globalAlpha = 0.07
  rect(columnX(g.at) - CHART.pitch / 2, CHART.y, CHART.pitch, floor - CHART.y, CREAM)
  ctx.globalAlpha = 1

  ctx.save()
  ctx.translate(0, LINE_Y)
  for (const part of lineOf(COLUMNS, firing && blink ? CREAM : ORANGE)) rect(...part)
  ctx.restore()
  ctx.textAlign = 'left'
  label(ctx, v.alert, CHART.x + 5, LINE_Y - 7, phone ? 18 : 13, ORANGE)
  ctx.textAlign = 'center'

  g.columns.forEach((c, i) => {
    const over = c.state === 'spike' && c.h >= HEIGHT.line
    const bob = c.state === 'rest' && !still ? Math.sin(g.time * 2.4 + i * 1.7) * 2.5 : 0
    const late = over && !still ? clamp((c.h - 150) / 40, 0, 1) * Math.sin(g.time * 70) * 3 : 0
    const squash = still ? 0 : v.hits[i] * 0.22
    const look = c.state === 'gold' ? 'gold' : over ? 'over' : 'calm'
    ctx.save()
    ctx.translate(columnX(i) + late, floor)
    ctx.scale(1 + squash, 1 - squash)
    for (const part of columnOf(c.h + bob, look, c.hat)) rect(...part)
    ctx.restore()
    if (over && blink && i !== g.at)
      label(ctx, '!', columnX(i), floor - c.h - (c.hat ? 24 : 9), 30, RED)
  })

  for (const part of FOOT) rect(...part)
  AGENTS.forEach((name, i) => {
    const lit = i === g.at ? CREAM : STEEL
    label(ctx, name, columnX(i), CHART.foot - 8, phone ? 18 : 14, lit)
  })

  // The otter rides its column, and leaps to the next.
  ctx.save()
  ctx.translate(v.x, v.y - (still ? 0 : Math.sin(v.leap * Math.PI) * 34))
  const [w, h] = [v.otter.width * 3, v.otter.height * 3]
  ctx.drawImage(v.otter, -w / 2, -h, w, h)
  ctx.translate(16, -18)
  ctx.rotate(v.swing > 0 ? 1.75 * Math.sin(Math.min(1, v.swing * 1.6) * (Math.PI / 2)) : 0.25)
  for (const part of MALLET) rect(...part)
  ctx.restore()

  for (const e of v.rings) {
    ctx.globalAlpha = 1 - e.age
    ctx.strokeStyle = e.fill
    ctx.lineWidth = 10 * (1 - e.age) + 2
    ctx.beginPath()
    ctx.arc(e.x, e.y, 16 + e.age * 58, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

export default function AlertsGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const v: Shown = Object.assign(view, {
        ...{ g, x: columnX(g.at), y: CHART.floor - HEIGHT.rest, leap: 0, swing: 0 },
        ...{ hits: g.columns.map(() => 0), rings: [], otter: bake('otter'), alert: t.alert },
      })
      let on = g.at
      const show = (e: Happened) => {
        if (e.type === 'rush') return view.news(g.wave, t.rush)
        if (e.type === 'wave')
          return view.news(e.n, e.n === CLOSE_FROM ? t.close : e.n === HATS_FROM ? t.hats : '')
        const x = columnX(e.at)
        const y = CHART.floor - e.h
        if (e.type === 'over') return fx.burst(x, y, RED, 7, 190)
        if (e.type === 'missed') {
          fx.burst(x, y, RED, 24, 460)
          fx.burst(x, y, GOLD, 14, 420)
          fx.pop(x, y + 34, t.missed, RED, 21)
          return fx.thump(12, 0.1)
        }
        // The rest are hits: the otter's there at once, and the mallet lands.
        v.x = x
        v.y = y
        v.leap = 0
        v.swing = 1
        v.hits[e.at] = 1
        if (e.type === 'whiff') fx.burst(x, y, STEEL, 4, 120)
        else if (e.type === 'false') {
          fx.burst(x, y, CREAM, 10, 240)
          fx.pop(x, y - 58, t.false, RED, 20)
          fx.thump(8, 0.06)
        } else if (e.type === 'hat') {
          fx.burst(x, y, STEEL, 16, 360)
          v.rings.push({ x, y, age: 0, fill: STEEL })
          fx.thump(5, 0.04)
        } else if (e.type === 'hit') {
          const { amount, times, gold } = e
          fx.burst(x, y, gold ? GOLD : RED, 12, 340)
          fx.burst(x, y, GOLD, 6 + times * 4, 400)
          v.rings.push({ x, y, age: 0, fill: times > 2 ? ORANGE : GOLD })
          fx.pop(x, y - 56, fmt.usdSigned(amount), GOLD, 19 + times * 2)
          fx.thump(gold ? 3 : 6 + times, gold ? 0.015 : 0.05)
        }
      }
      const move = (dt: number) => {
        if (on !== g.at) {
          on = g.at
          v.leap = 1
        }
        v.leap = Math.max(0, v.leap - dt * 5)
        v.swing = Math.max(0, v.swing - dt * 4.5)
        v.hits = v.hits.map((n) => Math.max(0, n - dt * 6))
        v.x += (columnX(g.at) - v.x) * Math.min(1, dt * 20)
        v.y += (CHART.floor - g.columns[g.at].h - v.y) * Math.min(1, dt * 24)
        age(v.rings, (e) => (e.age += dt * 3))
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.lives, low: g.lives < 3, times: g.times }),
      }
    },
    [locale, t]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell

  const go = useCallback(
    (dx: number) => {
      const g = gameRef.current
      if (g) g.at = (g.at + dx + COLUMNS) % COLUMNS
    },
    [gameRef]
  )
  const press = useCallback(() => {
    const g = gameRef.current
    if (phase !== 'run' || !g) return act()
    g.hit = true
    // The hint stays until something's been caught.
    if (g.saved) setMoved(true)
  }, [gameRef, phase, act, setMoved])
  useArrows(seen, go, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    g.at = clamp(Math.floor((at(e).x - CHART.x) / CHART.pitch), 0, COLUMNS - 1)
    if (e.type === 'pointerdown' && phase === 'run') press()
  }

  return (
    <GameShell
      name="alerts"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.lives}
        </span>
      }
      canvasClass="cursor-pointer touch-none"
      onAim={aim}
      onExit={onExit}
    />
  )
}
