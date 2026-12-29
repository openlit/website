'use client'

import { useCallback, useRef, type PointerEvent } from 'react'
import { age, bake, bakeGrid, bestScore, useSteering } from '@/components/home/game-kit'
import { PALETTE, SPRITES } from '@/components/home/pixel-critters'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/roi-game'
import {
  BIG_FROM,
  KICK,
  newGame,
  PAYS,
  POOR_FROM,
  SLIPS,
  spot,
  step,
  timesOf,
  WAITS,
  type Agent,
  type Game,
  type Happened,
} from 'lib/roi-game'
import { BEAM, crate, crateTop, GEM, PIVOT, STAND } from './beam'
import { label, MONO, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, GREEN, LINE, NIGHT, ORANGE, RED, type Part } from './paint'

/*
 * Tipping Point, the ROI page's game: click the beam and keep it level while
 * agents earn back what they cost. The mouse, a finger or the arrow keys run
 * the otter along it; a click, a tap or Space kicks. Escape leaves.
 *
 * Loaded only when someone heads for the beam, so the page pays nothing for
 * it. The rules are in lib/roi-game.ts; this draws them on a canvas over the
 * scene's own sky and ground. game-shell.tsx has the score and the buttons.
 */

const COPY = words('roi-game', en)
const BEST = bestScore('openlit:roi-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.wave }
/** A touch shorter than this is a tap: a kick. */
const TAP_MS = 220
/** The budget is running out: its bar turns red. */
const LOW = 0.3

/** An agent leaving: falling off the end, or flying off paid back. */
type Leaving = { x: number; y: number; vx: number; vy: number; poor: boolean; age: number }
type Shown = View & {
  g: Game
  leaving: Leaving[]
  /** How squashed each agent is, by where it landed: 1, then springing back. */
  thuds: { x: number; age: number }[]
  /** Seconds left of the otter's kick, on screen. */
  kicked: number
  otter: HTMLCanvasElement
  bot: HTMLCanvasElement
  poor: HTMLCanvasElement
  roi: (n: number) => string
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still, phone } = v
  const boxes = (list: readonly Part[], x = 0, y = 0) => {
    for (const [dx, dy, w, h, fill] of list) rect(x + dx, y + dy, w, h, fill)
  }
  const sprite = (of: HTMLCanvasElement, x: number, y: number, px: number, flip = false) => {
    ctx.save()
    ctx.translate(x, y)
    if (flip) ctx.scale(-1, 1)
    ctx.drawImage(of, (-of.width * px) / 2, -of.height * px, of.width * px, of.height * px)
    ctx.restore()
  }

  boxes(STAND)
  // The budget, on the stand: agents eat it, gems fill it.
  const full = Math.round(g.budget * 148)
  const low = g.budget < LOW
  rect(PIVOT.x - 80, 258, 160, 24, LINE)
  rect(PIVOT.x - 74, 264, 148, 12, '#4a4e59')
  if (!low || still || Math.floor(g.time * 6) % 2) {
    rect(PIVOT.x - 74, 264, full, 12, low ? RED : GREEN)
  }
  ctx.save()
  ctx.translate(PIVOT.x, PIVOT.y)
  ctx.rotate(g.lean)
  boxes(BEAM)

  // How far it leans: past the red marks, things slide.
  const lean = g.lean / SLIPS
  const slides = Math.abs(lean) > 1
  const blink = still || Math.floor(g.time * 8) % 2 > 0
  if (slides && blink) rect(-9, 2, 18, 16, RED)

  for (const a of g.agents) {
    if (a.drop > 0) {
      // Where it comes down.
      const w = 30 + a.weight * 11
      if (blink) rect(a.x - w / 2, -5, w, 5, a.poor ? RED : GOLD)
      continue
    }
    drawAgent(v, a, a.x, 0, boxes, sprite)
  }
  for (const e of g.gems) {
    // About to go: it blinks.
    if (e.age > 5 && Math.floor(e.age * 9) % 2) continue
    boxes(GEM, e.x, -e.h - (still ? 0 : Math.abs(Math.sin(e.age * 4)) * 3))
  }
  const hop = still ? 0 : Math.sin(Math.min(1, v.kicked * 4) * Math.PI) * 12
  const run = still || !(g.steer || g.target !== null) ? 0 : Math.abs(Math.sin(g.x * 0.09)) * 3
  sprite(v.otter, g.x, -hop - run, 3.4, g.face < 0)
  // Within its kick's reach.
  const near = g.agents.some((a) => a.poor && a.drop <= 0 && Math.abs(a.x - g.x) < KICK)
  if (near && blink) label(ctx, '!', g.x, -72, 26, RED)
  ctx.restore()

  // On their way down, over the beam: straight down, whatever it does.
  for (const a of g.agents) {
    if (a.drop <= 0) continue
    const at = spot(g, a.x)
    const y = PIVOT.y + at.y - a.drop * a.drop * 170 - a.drop * 40
    const x = PIVOT.x + at.x
    const top = y - crateTop(a.weight) - 48
    rect(x - 34, top - 26, 68, 14, LINE)
    rect(x - 24, top - 34, 48, 10, LINE)
    rect(x - 31, top - 24, 62, 10, a.poor ? RED : ORANGE)
    rect(x - 21, top - 31, 42, 9, a.poor ? '#ff9d92' : GOLD)
    for (const dx of [-29, 26]) rect(x + dx, top - 12, 3, 30, CREAM)
    drawAgent(v, a, x, y, boxes, sprite)
  }
  for (const e of v.leaving) {
    ctx.globalAlpha = 1 - e.age * e.age
    ctx.save()
    ctx.translate(e.x, e.y)
    if (!still && e.vy > -200) ctx.rotate(e.age * 5 * Math.sign(e.vx))
    sprite(e.poor ? v.poor : v.bot, 0, 20, 3)
    ctx.restore()
    if (e.vy < -200 && blink) rect(e.x - 8, e.y + 20, 16, 18, GOLD)
  }
  ctx.globalAlpha = 1

  // What each earns for what it costs, upright and over everything.
  const size = phone ? 19 : 15
  for (const a of g.agents) {
    if (a.drop > 0.75) continue
    const at = spot(g, a.x)
    const y =
      PIVOT.y +
      at.y -
      crateTop(a.weight) -
      54 -
      (a.drop > 0 ? a.drop * a.drop * 170 + a.drop * 40 + 36 : 0)
    const x = PIVOT.x + at.x + (a.drop > 0 ? 0 : Math.sin(g.lean) * 60)
    const text = v.roi(a.roi)
    ctx.font = `700 ${size}px ${MONO}`
    const w = ctx.measureText(text).width + 12
    rect(x - w / 2 - 3, y - size - 3, w + 6, size + 9, LINE)
    rect(x - w / 2, y - size, w, size + 3, a.poor ? RED : NIGHT)
    ctx.fillStyle = a.poor ? LINE : '#c6f24e'
    ctx.fillText(text, x, y - 1)
    // How much it has earned back.
    if (a.poor || a.drop > 0) continue
    for (let i = 0; i < PAYS; i++) rect(x - 15 + i * 10, y + 7, 9, 5, i < a.given ? GREEN : LINE)
  }
}

type Boxes = (list: readonly Part[], x?: number, y?: number) => void
type Drawn = (of: HTMLCanvasElement, x: number, y: number, px: number, flip?: boolean) => void

/** An agent on the crate it costs, its foot on (x, y). */
function drawAgent(v: Shown, a: Agent, x: number, y: number, boxes: Boxes, sprite: Drawn) {
  const thud = v.still ? undefined : v.thuds.find((t) => Math.abs(t.x - a.x) < 30)
  const down = thud ? Math.sin(thud.age * Math.PI * 3) * 7 * (1 - thud.age) : 0
  boxes(crate(a.weight, a.poor), x, y)
  sprite(a.poor ? v.poor : v.bot, x, y - crateTop(a.weight) + down, 3)
}

export default function RoiGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const pressed = useRef(0)
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const v: Shown = Object.assign(view, {
        ...{ g, leaving: [], thuds: [], kicked: 0, otter: bake('otter'), bot: bake('bot') },
        poor: bakeGrid(SPRITES.bot, { ...PALETTE, l: RED, o: RED }),
        roi: (n: number) => `${fmt.dec(n, 1)}x`,
      })
      const place = (x: number) => {
        const at = spot(g, x)
        return { x: PIVOT.x + at.x, y: PIVOT.y + at.y }
      }
      const show = (e: Happened) => {
        if (e.type === 'wave')
          return view.news(e.n, e.n === POOR_FROM ? t.poor : e.n === BIG_FROM ? t.big : '')
        const { x, y } = place(e.x)
        if (e.type === 'land') {
          v.thuds.push({ x: e.x, age: 0 })
          fx.burst(x, y, CREAM, 6, 130)
          fx.thump(2 + e.weight * 2)
        } else if (e.type === 'gem') {
          const text = `${fmt.usdSigned(e.amount)}${e.times > 1 ? ` ×${e.times}` : ''}`
          fx.pop(x, y - 66, text, GOLD, 16 + e.times)
          fx.burst(x, y - 20, GREEN, 5 + e.times, 190)
        } else if (e.type === 'gone') fx.burst(x, y - 8, GREEN, 4, 90)
        else if (e.type === 'paid') {
          v.leaving.push({ x, y: y - 40, vx: 0, vy: -320, poor: false, age: 0 })
          fx.pop(x, y - 104, t.paid, CREAM, 18)
          fx.pop(x, y - 80, fmt.usdSigned(e.amount), GOLD, 22)
          fx.burst(x, y - 30, GOLD, 16, 300)
        } else if (e.type === 'kick') {
          v.kicked = 0.25
          fx.burst(x, y - 34, e.poor ? RED : CREAM, e.poor ? 14 : 4, e.poor ? 320 : 130)
          fx.thump(e.poor ? 8 : 2, e.poor ? 0.07 : 0)
        } else {
          const poor = e.type === 'dropped'
          const vx = Math.sign(e.x) * 170
          v.leaving.push({ x, y: y - 30, vx, vy: -150, poor, age: 0 })
          if (poor) fx.pop(x, y - 60, fmt.usdSigned(e.amount), GOLD, 22)
          else {
            fx.pop(x, y - 60, t.lost, RED, 20)
            fx.thump(10)
          }
        }
      }
      const move = (dt: number) => {
        v.kicked = Math.max(0, v.kicked - dt)
        age(v.thuds, (e) => (e.age += dt * 2.6))
        age(v.leaving, (e) => {
          const flies = e.vy < -200
          e.x += e.vx * dt
          e.y += e.vy * dt
          e.vy += (flies ? -500 : 900) * dt
          e.age += dt * 1.1
        })
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({
          count: Math.ceil(g.budget * 100),
          low: g.budget < LOW,
          times: timesOf(g.streak),
        }),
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
    if (phase === 'run' && gameRef.current) gameRef.current.kick = WAITS
    else act()
  }, [gameRef, phase, act])
  useSteering(seen, steer, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    g.target = at(e).x - PIVOT.x
    if (phase !== 'run') return
    setMoved(true)
    if (e.type !== 'pointerdown') return
    if (e.pointerType === 'mouse') g.kick = WAITS
    else pressed.current = performance.now()
  }
  const release = () => {
    if (performance.now() - pressed.current < TAP_MS && gameRef.current)
      gameRef.current.kick = WAITS
    pressed.current = 0
  }

  return (
    <GameShell
      name="roi"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.budget}
        </span>
      }
      canvasClass="touch-none"
      onAim={aim}
      onRelease={release}
      onExit={onExit}
    />
  )
}
