'use client'

import { useCallback, type PointerEvent } from 'react'
import { bake, bakeGrid, bestScore, useSteering } from '@/components/home/game-kit'
import {
  label,
  useGameCanvas,
  type Rect,
  type View,
} from '@/components/features/scenes/game-canvas'
import { GameShell } from '@/components/features/scenes/game-shell'
import { rand } from '@/components/features/scenes/kit'
import {
  CREAM,
  GOLD,
  LINE,
  ORANGE,
  RED,
  STEEL,
  type Part,
} from '@/components/features/scenes/paint'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/about-game'
import {
  deepest,
  KINDS,
  newGame,
  RIVER,
  step,
  timesFor,
  WHALE_FROM,
  type Fish,
  type Game,
  type Happened,
  type Kind,
} from 'lib/about-game'
import { clamp } from 'lib/game'
import { BOAT, ROD, SWIMMERS, TIP } from './fish'

/*
 * Gone Fishing, the About page's game: click the river and steer the hook,
 * down past the fish, then up through them. The mouse, a finger or the arrow
 * keys steer; a click or Space reels in early. Escape leaves.
 *
 * Loaded only when someone heads for the river, so the page pays nothing for
 * it. The rules are in lib/about-game.ts; this draws them on a canvas: the
 * boat stays at the top, and the river under it scrolls with the hook.
 * game-shell.tsx has the score and the buttons.
 */

const COPY = words('about-game', en)
const BEST = bestScore('openlit:about-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.cast }

/** The surface on screen, and how far under it the hook hangs: high going down, low coming up. */
const SURFACE = 78
const HANG = { down: 46, up: 176, rest: 0 }
/** Units of depth to a band of water, and the depth at which it's darkest. */
const BAND = 40
const DARKEST = 2000
/** The water from the surface to the bottom, and the rock beside it, in light and dark. */
const DAY = { top: [169, 216, 240], low: [92, 158, 205], rock: '#8f6b43', dark: '#6f5232' }
const NIGHT = { top: [20, 48, 70], low: [6, 12, 22], rock: '#241c14', dark: '#17130f' }

type Shown = View & {
  g: Game
  /** How deep the top of the picture is, and where the boat is. */
  look: number
  boat: number
  time: number
  /** How much the hook has just been pulled, 1 to 0. */
  tug: number
  haul: string
  otter: HTMLCanvasElement
  swimmers: Record<Kind, HTMLCanvasElement>
}

function drawWater(rect: Rect, v: Shown) {
  const { x, y, w, h } = v.frame
  const paint = document.documentElement.classList.contains('dark') ? NIGHT : DAY
  const foot = y + h
  const first = Math.floor(v.look / BAND)
  for (let i = first; SURFACE + i * BAND - v.look < foot; i++) {
    const deep = Math.min(1, (i * BAND) / DARKEST)
    const mix = paint.top.map((c, k) => Math.round(c + (paint.low[k] - c) * deep))
    const top = Math.max(SURFACE, SURFACE + i * BAND - v.look)
    rect(x, top, w, SURFACE + (i + 1) * BAND - v.look - top + 0.5, `rgb(${mix.join()})`)
  }
  // Bubbles, and the banks, uneven all the way down.
  for (let i = first; SURFACE + i * BAND - v.look < foot; i++) {
    const top = Math.max(SURFACE, SURFACE + i * BAND - v.look)
    const tall = SURFACE + (i + 1) * BAND - v.look - top + 0.5
    for (const [n, s] of [
      [1, 5],
      [2, 3],
    ]) {
      const by = top + rand(i * 7 + n) * BAND
      if (by > SURFACE + 8)
        rect(RIVER.x0 + 30 + rand(i * 3 + n) * 600, by, s, s, 'rgba(255,255,255,0.28)')
    }
    const left = RIVER.x0 - 4 - Math.round(rand(i + 5) * 4) * 4
    const right = RIVER.x1 + 4 + Math.round(rand(i + 11) * 4) * 4
    rect(x, top, left - x, tall, paint.rock)
    rect(right, top, x + w - right, tall, paint.rock)
    rect(left - 6, top, 6, tall, paint.dark)
    rect(right, top, 6, tall, paint.dark)
    if (i % 2) {
      rect(left - 40 - rand(i) * 90, top + 12, 16, 8, paint.dark)
      rect(right + 26 + rand(i + 2) * 90, top + 12, 16, 8, paint.dark)
    }
  }
}

/** A fish where it swims, or hanging from the line by its mouth. */
function drawFish(ctx: CanvasRenderingContext2D, v: Shown, f: Fish) {
  const { g, time, still } = v
  const picture = v.swimmers[f.kind]
  const { cell } = SWIMMERS[f.kind]
  const [w, h] = [picture.width * cell, picture.height * cell]
  ctx.save()
  if (f.hooked) {
    // Under the hook, fanned out, the first caught lowest.
    const place = g.caught - f.hooked
    const sway = still ? 0 : Math.sin(time * 5 + f.id) * 0.12
    ctx.translate(g.x, SURFACE + g.d - v.look + 8 + Math.min(48, place * 5))
    ctx.rotate(((f.hooked % 5) - 2) * 0.32 + sway + Math.PI / 2)
    ctx.scale(0.8, 0.8)
    ctx.drawImage(picture, 0, -h / 2, w, h)
  } else {
    const wave = still ? 0 : Math.sin(time * 3 + f.id * 2) * 3
    ctx.translate(f.x, SURFACE + f.d - v.look + wave)
    if (f.kind === 'waste' || f.kind === 'whale') {
      const r = KINDS[f.kind].r * (1.5 + (still ? 0 : Math.sin(time * 6 + f.id) * 0.15))
      ctx.fillStyle = 'rgba(255,209,102,0.22)'
      ctx.beginPath()
      ctx.ellipse(0, 0, r * 1.35, r, 0, 0, 7)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(0, 0, r * 1.05, r * 0.75, 0, 0, 7)
      ctx.fill()
    }
    if (f.vx > 0 && f.kind !== 'bill') ctx.scale(-1, 1)
    ctx.drawImage(picture, -w / 2, -h / 2, w, h)
  }
  ctx.restore()
}

const squares = (rect: Rect, of: Part[], x: number, y: number) => {
  for (const [sx, sy, w, h, fill] of of) rect(x + sx, y + sy, w, h, fill)
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, frame, boat, look, still } = v
  const foot = frame.y + frame.h
  drawWater(rect, v)

  ctx.save()
  ctx.beginPath()
  ctx.rect(frame.x, SURFACE, frame.w, foot)
  ctx.clip()
  // As far as this line goes.
  const end = SURFACE + deepest(g.cast) - look
  if (end < foot) for (let x = RIVER.x0; x < RIVER.x1; x += 24) rect(x + 4, end + 16, 14, 4, ORANGE)
  const shown = g.fish.filter((f) => {
    const y = SURFACE + f.d - look
    return f.hooked ? g.going !== 'rest' : y > SURFACE - 40 && y < foot + 40
  })
  for (const f of shown) if (!f.hooked) drawFish(ctx, v, f)
  ctx.restore()

  // The line, from the rod's tip to the hook.
  const lift = still ? 0 : Math.sin(v.time * 2.4) * 2
  const tip = { x: boat + TIP.x, y: SURFACE + TIP.y + lift }
  const hookY = g.going === 'rest' ? tip.y + 26 : SURFACE + g.d - look
  const hookX = g.going === 'rest' ? tip.x : g.x
  ctx.beginPath()
  ctx.moveTo(tip.x, tip.y)
  ctx.quadraticCurveTo(tip.x + (hookX - tip.x) * 0.2, (tip.y + hookY) / 2, hookX, hookY - 8)
  ctx.lineWidth = 2
  ctx.strokeStyle = v.tug > 0 ? GOLD : CREAM
  ctx.stroke()
  for (const f of shown) if (f.hooked) drawFish(ctx, v, f)
  if (!g.over) {
    const s = 1 + v.tug * 0.5
    const hook: Part[] = [
      [-4, -11, 8, 20, LINE],
      [-13, 3, 17, 9, LINE],
      [-13, -5, 8, 14, LINE],
      [-2, -9, 4, 16, STEEL],
      [-11, 5, 13, 5, STEEL],
      [-11, -3, 4, 10, STEEL],
      [-4, -13, 8, 5, RED],
    ]
    for (const [x, y, w, h, fill] of hook) rect(hookX + x * s, hookY + y * s, w * s, h * s, fill)
  }
  if (g.haul > 0 && g.going === 'up') {
    const side = hookX > 1000 ? -58 : 58
    label(ctx, v.haul, hookX + side, hookY + 5, v.phone ? 21 : 17, GOLD)
  }

  squares(rect, ROD, boat, SURFACE + lift)
  const [w, h] = [v.otter.width * 3, v.otter.height * 3]
  ctx.drawImage(v.otter, boat - 4 - w / 2, SURFACE - 10 - h + lift, w, h)
  squares(rect, BOAT, boat, SURFACE + lift)
  rect(frame.x, SURFACE, frame.w, 3, 'rgba(255,255,255,0.45)')
  for (let x = frame.x - (still ? 0 : (v.time * 14) % 48); x < frame.x + frame.w; x += 48)
    rect(x, SURFACE + 3, 22, 3, 'rgba(255,255,255,0.3)')
}

export default function AboutGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      const baked = (kind: Kind) => bakeGrid(SWIMMERS[kind].grid, SWIMMERS[kind].colors)
      const hang = () => Math.max(0, g.d - HANG[g.going])
      const v: Shown = Object.assign(view, {
        ...{ g, look: hang(), boat: g.x - TIP.x, time: 0, tug: 0 },
        ...{ haul: fmt.usd(g.haul), otter: bake('otter') },
        swimmers: {
          ...{ call: baked('call'), waste: baked('waste') },
          ...{ whale: baked('whale'), bill: baked('bill') },
        },
      })
      const show = (e: Happened) => {
        if (e.type === 'bite') {
          const y = SURFACE + e.d - v.look
          const rich = e.kind !== 'call'
          v.tug = 1
          v.haul = fmt.usd(g.haul)
          fx.burst(e.x, y, rich ? GOLD : '#a9d4ee', rich ? 16 : 7, rich ? 300 : 170)
          fx.pop(e.x, y - 14, fmt.usdSigned(e.amount), rich ? GOLD : CREAM, rich ? 24 : 16)
          if (rich) fx.thump(e.kind === 'whale' ? 10 : 4, e.kind === 'whale' ? 0.12 : 0.04)
        } else if (e.type === 'turn') {
          if (e.deep) fx.thump(4)
          if (g.cast === 1) view.news(g.cast, t.deep)
        } else if (e.type === 'snap') {
          const y = SURFACE + e.d - v.look
          fx.thump(12, 0.12)
          fx.burst(e.x, y, RED, 22, 380)
          fx.burst(e.x, y, CREAM, 12, 300)
          fx.pop(clamp(e.x, 620, 980), y - 20, t.snap, RED, 28)
          if (e.lost) fx.pop(clamp(e.x, 620, 980), y + 12, fmt.usdSigned(-e.lost), CREAM, 20)
        } else if (e.type === 'land') {
          if (!e.amount) return
          const size = Math.min(40, 20 + e.n * 1.5)
          fx.pop(v.boat + 20, SURFACE + 40, fmt.usdSigned(e.amount), GOLD, size)
          fx.burst(v.boat + 30, SURFACE - 6, GOLD, Math.min(40, 8 + e.n * 3), 380)
          fx.thump(Math.min(9, 2 + e.n * 0.6))
        } else view.news(e.n, e.n === WHALE_FROM ? t.whale : '')
      }
      const move = (dt: number) => {
        v.time += dt
        v.tug = Math.max(0, v.tug - dt * 5)
        // Quick back to the top; behind the hook the rest of the time.
        const rate = g.going === 'rest' ? 7 : 3.2
        v.look += (hang() - v.look) * Math.min(1, dt * rate)
        const over = (g.going === 'rest' && g.target !== null ? g.target : g.x) - TIP.x
        v.boat += (clamp(over, 500, 1080) - v.boat) * Math.min(1, dt * 3)
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.lines, low: g.lines < 2, times: timesFor(g.caught) }),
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
    if (phase === 'run' && gameRef.current) gameRef.current.reel = true
    else act()
  }, [gameRef, phase, act])
  useSteering(seen, steer, press, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    const { x } = at(e)
    // The hint stays until they've really steered.
    if (phase === 'run' && Math.abs(x - g.x) > 30) setMoved(true)
    g.target = x
    // A finger has to press to steer, so only a mouse reels in with one.
    if (e.type === 'pointerdown' && phase === 'run' && e.pointerType === 'mouse') g.reel = true
  }

  return (
    <GameShell
      name="about"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.lines}
        </span>
      }
      canvasClass="touch-none"
      onAim={aim}
      onExit={onExit}
    />
  )
}
