'use client'

import { useCallback, type PointerEvent } from 'react'
import { age, bake, bestScore, useArrows } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/toolkit-game'
import { clamp } from 'lib/game'
import {
  ALL_FROM,
  FAST_FROM,
  LANE,
  LANES,
  newGame,
  OTTER_X,
  step,
  timesFor,
  TO_PUBLISH,
  TWO_FROM,
  type Agent,
  type Game,
  type Happened,
} from 'lib/toolkit-game'
import { CARD, INK, SHOP, TOOL } from './bench'
import { MONO, sign, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, LINE, ORANGE, RED } from './paint'

/*
 * Tool Toss, the Toolkit page's game: click the bench and keep the agents
 * supplied. Clicking a shelf sends the otter there to throw what it holds,
 * clicking the tools swaps them, and the publish button serves everyone. On
 * the keyboard: up and down, Space, left to swap and right to publish. Escape
 * leaves.
 *
 * Loaded only when someone heads for the bench, so the page pays nothing for
 * it. The rules are in lib/toolkit-game.ts; this draws them on a canvas over
 * the scene's own sky and ground. game-shell.tsx has the score and the
 * buttons.
 */

const COPY = words('toolkit-game', en)
const BEST = bestScore('openlit:toolkit-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.wave }

/** The tools in hand and next, and the publish button: both are pressed too. */
const TRAY = { x: 1040, y: 56, w: 98, h: 128 }
const PUBLISH = { x: 1040, y: 204, w: 98, h: 84 }

type Leaving = { agent: Agent; age: number }
type Shown = View & {
  g: Game
  t: { hand: string; swap: string; publish: string }
  bot: HTMLCanvasElement
  laptop: HTMLCanvasElement
  otter: HTMLCanvasElement
  /** The served, hopping off the way they came. */
  leaving: Leaving[]
  /** How jolted each agent still is, by id, from a wrong tool. */
  jolts: Map<number, number>
  /** A flash down every shelf as a version goes out. */
  wave: number
}

function drawTool(rect: Rect, tool: number, x: number, y: number, k = 1) {
  for (const [a, b, w, h, fill] of TOOL[tool]) rect(x + a * k, y + b * k, w * k, h * k, fill)
}

function drawCard(rect: Rect, tool: number, x: number, y: number, k = 1, edge = CREAM) {
  for (const [a, b, w, h, fill] of CARD)
    rect(x + a * k, y + b * k, w * k, h * k, fill === CREAM ? edge : fill)
  drawTool(rect, tool, x, y, k * 0.86)
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still } = v
  const blink = still || Math.floor(g.time * 8) % 2 > 0
  for (const part of SHOP) rect(...part)

  // The shelf the otter is at.
  const at = LANES[g.queue[0] ?? g.lane]
  ctx.globalAlpha = 0.16
  rect(LANE.x0 - 40, at - 50, LANE.x1 - LANE.x0 + 40, 50, INK[g.hand])
  ctx.globalAlpha = 1
  if (v.wave > 0) {
    ctx.globalAlpha = v.wave * 0.7
    for (const y of LANES) rect(LANE.x0 - 40, y - 46, LANE.x1 - LANE.x0 + 40, 46, GOLD)
    ctx.globalAlpha = 1
  }

  const body = (a: Agent, x: number, y: number) => {
    const of = a.needs.length > 1 ? v.laptop : v.bot
    const [w, h] = [of.width * 3, of.height * 3]
    ctx.drawImage(of, x - w / 2, y - h, w, h)
  }
  for (const { agent, age } of v.leaving) {
    ctx.globalAlpha = 1 - age
    const hop = still ? 0 : Math.abs(Math.sin(age * 9)) * 14
    body(agent, agent.x - age * 150, LANES[agent.lane] - hop)
    ctx.globalAlpha = 1
  }
  for (const a of g.agents) {
    const near = a.x > LANE.x1 - 130
    const y = LANES[a.lane]
    const walk = still ? 0 : Math.abs(Math.sin(a.x / 7)) * 3
    const jolt = still ? 0 : Math.sin((v.jolts.get(a.id) ?? 0) * 20) * 4
    if (a.fast) for (const i of [0, 1, 2]) rect(a.x - 46 - i * 6, y - 14 - i * 11, 16, 3, CREAM)
    body(a, a.x + jolt, y - walk)
    if (a.needs.length > 1) drawCard(rect, a.needs[1], a.x + 5, y - 46 - walk, 0.5)
    drawCard(rect, a.needs[0], a.x + 38 + jolt, y - 25 - walk, 1, near && blink ? RED : CREAM)
  }
  for (const t of g.thrown) {
    ctx.globalAlpha = 0.4
    if (!still) rect(t.x + 14, LANES[t.lane] - 26, 40, 8, INK[t.tool])
    ctx.globalAlpha = 1
    drawTool(rect, t.tool, t.x, LANES[t.lane] - 22)
  }

  const [w, h] = [v.otter.width * 3, v.otter.height * 3]
  ctx.drawImage(v.otter, OTTER_X - w / 2 + 4, g.y - h + 4, w, h)
  drawTool(rect, g.hand, OTTER_X - 24, g.y - 20, 0.9)
  drawTray(ctx, rect, v, blink)
}

/** The tools in hand and next, and the publish button filling up. */
function drawTray(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown, blink: boolean) {
  const { g, t, phone } = v
  const small = phone ? 15 : 12
  sign(rect, TRAY.x, TRAY.y, TRAY.w, TRAY.h)
  const mid = TRAY.x + TRAY.w / 2
  ctx.font = `700 ${small}px ${MONO}`
  ctx.fillStyle = '#b0aaa0'
  ctx.fillText(t.hand, mid, TRAY.y + 17, TRAY.w - 10)
  ctx.fillText(t.swap, mid, TRAY.y + TRAY.h - 8, TRAY.w - 10)
  drawCard(rect, g.hand, mid - 18, TRAY.y + 61, 1.35, INK[g.hand])
  drawCard(rect, g.next, mid + 32, TRAY.y + 74, 0.75)

  const { x, y, w, h } = PUBLISH
  const full = g.ready >= TO_PUBLISH
  sign(rect, x, y, w, h, full && blink ? GOLD : ORANGE)
  if (full) rect(x, y, w, h, ORANGE)
  ctx.font = `700 ${phone ? 17 : 15}px ${MONO}`
  ctx.fillStyle = full ? LINE : '#b0aaa0'
  ctx.fillText(t.publish, mid, y + 28, w - 10)
  ctx.font = `700 ${phone ? 22 : 20}px ${MONO}`
  ctx.fillStyle = full ? LINE : CREAM
  ctx.fillText(`v${g.version + 1}`, mid, y + 54)
  const cell = (w - 14) / TO_PUBLISH
  for (let i = 0; i < TO_PUBLISH; i++)
    rect(x + 7 + i * cell, y + h - 17, cell - 1, 8, i < g.ready ? (full ? LINE : GOLD) : '#2b2b36')
}

export default function ToolkitGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const v: Shown = Object.assign(view, {
        ...{ g, t, bot: bake('bot'), laptop: bake('laptop'), otter: bake('otter') },
        ...{ leaving: [], jolts: new Map(), wave: 0 },
      })
      const news: Record<number, string> = {
        ...{ [ALL_FROM]: t.four, [TWO_FROM]: t.two, [FAST_FROM]: t.fast },
      }
      const show = (e: Happened) => {
        if (e.type === 'served') {
          const { agent: a } = e
          const y = LANES[a.lane]
          if (e.done) v.leaving.push({ agent: { ...a }, age: 0 })
          fx.burst(a.x + 20, y - 24, INK[e.tool], 9, 230)
          const text = `${fmt.usdSigned(e.amount)}${e.times > 1 ? ` ×${e.times}` : ''}`
          fx.pop(a.x, y - 40, text, GOLD, 15 + e.times * 2)
          fx.thump(2)
        } else if (e.type === 'wrong') {
          v.jolts.set(e.agent.id, 0.5)
          fx.burst(e.agent.x, LANES[e.agent.lane] - 24, RED, 7, 200)
          fx.pop(e.agent.x, LANES[e.agent.lane] - 40, '✕', RED, 24)
          fx.thump(3)
        } else if (e.type === 'missed') fx.burst(LANE.x0 + 6, LANES[e.lane] - 16, '#8f93a3', 7, 160)
        else if (e.type === 'reached') {
          fx.burst(LANE.x1, LANES[e.agent.lane] - 24, RED, 20, 320)
          fx.pop(LANE.x1 - 60, LANES[e.agent.lane] - 30, t.reached, RED, 20)
          fx.thump(10, 0.08)
        } else if (e.type === 'ready') view.news(g.wave, t.ready)
        else if (e.type === 'publish') {
          v.wave = 1
          for (const a of e.agents) {
            v.leaving.push({ agent: { ...a }, age: 0 })
            fx.burst(a.x, LANES[a.lane] - 24, GOLD, 8, 300)
          }
          fx.pop(690, 150, t.published(`v${e.version}`), CREAM, 24)
          if (e.amount) fx.pop(690, 184, fmt.usdSigned(e.amount), GOLD, 26)
          fx.thump(8, 0.1)
        } else if (e.type === 'wave') view.news(e.n, news[e.n] ?? '')
      }
      const move = (dt: number) => {
        age(v.leaving, (l) => (l.age += dt * 1.9))
        for (const [id, left] of v.jolts) {
          if (left > dt) v.jolts.set(id, left - dt)
          else v.jolts.delete(id)
        }
        v.wave = Math.max(0, v.wave - dt * 1.8)
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.lives, low: g.lives < 2, times: timesFor(g.streak) }),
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
      if (dy) g.lane = clamp(g.lane + dy, 0, LANES.length - 1)
      else if (dx < 0) g.swap = true
      else g.publish = true
    },
    [gameRef, phase, setMoved]
  )
  const press = useCallback(() => {
    const g = gameRef.current
    if (!g || phase !== 'run') return act()
    if (g.queue.length < 2) g.queue.push(g.lane)
    setMoved(true)
  }, [gameRef, phase, act, setMoved])
  useArrows(seen, move, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g || phase !== 'run') return
    const { x, y } = at(e)
    const down = e.type === 'pointerdown'
    if (x > TRAY.x - 14) {
      if (!down) return
      if (y > PUBLISH.y - 10) g.publish = true
      else g.swap = true
    } else {
      const lane = LANES.findIndex((top) => y < top + 10)
      g.lane = lane < 0 ? LANES.length - 1 : lane
      if (!down) return
      if (g.queue.length < 2) g.queue.push(g.lane)
    }
    setMoved(true)
  }

  return (
    <GameShell
      name="toolkit"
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
