'use client'

import { useCallback, useEffect, useRef } from 'react'
import { prefersReducedMotion } from 'lib/motion'
import { age, bake, bestScore, useSteering, readInk, write } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/wreck-game'
import {
  ARMOUR_FROM,
  BALL_R,
  ballAt,
  FLY_FROM,
  GROUND_Y,
  newGame,
  RAIL,
  RAIL_Y,
  step,
  STEP,
  HARD,
  TOWER,
  type Bug,
  type Game,
  type Happened,
} from 'lib/wreck-game'
import { brace, STEEL, STEEL_LOW } from './crane'
import { GAME, GameShell, useGame } from './game-shell'
import { frameFor, type Frame } from './kit'
import { ART_W, GOLD, PANEL, PANEL_ART, ROOF, SLAB, type Kind } from './panel-art'

/*
 * Wrecking Bot, the AI Assistant page's game: click the tower and the robot
 * takes the crane out. Slide it and the ball swings; cost bugs go flying. The
 * mouse, a finger or the arrow keys drive it, Escape leaves.
 *
 * Loaded only when someone heads for the tower, so the page pays nothing for
 * it. The rules are in lib/wreck-game.ts; this draws them on a canvas over the
 * scene's own backdrop, and keeps the score and buttons as real text over it.
 * It pauses in a hidden tab or off screen, where the keys go back to the page.
 */

const COPY = words('wreck-game', en)
const BEST = bestScore('openlit:wreck-best-saved')

const MONO = 'ui-monospace, SFMono-Regular, Menlo, "PingFang SC", "Noto Sans SC", monospace'
const RED = '#ef4444'
const CREAM = '#f6f2ea'
const GREY = '#8a8f9c'
const IRON = ['#120c08', '#3a3f4d', '#5b6274', '#9aa3b8']

const MAST = brace(RAIL_Y, GROUND_Y, -12, 12, false)
const JIB = brace(-301, 301, -10, 4, true)
/** Half the ball's picture: its radius and its outline. */
const EDGE = BALL_R + 2
/** The tower's panels, from the hut up. */
const STACK: Kind[] = ['dataset', 'evaluation', 'dashboard', 'budget']

type Names = Record<Kind, string>
type Pop = { x: number; y: number; text: string; fill: string; big: number; age: number }
type Bit = { x: number; y: number; vx: number; vy: number; s: number; fill: string; age: number }
type Rect = (x: number, y: number, w: number, h: number, fill: string) => void

type Shown = {
  g: Game
  frame: Frame
  pops: Pop[]
  bits: Bit[]
  /** Where the ball has just been. */
  trail: { x: number; y: number; fast: boolean }[]
  shake: number
  phone: boolean
  still: boolean
  dark: boolean
  ink: string
}
type Kit = {
  bot: HTMLCanvasElement
  glow: HTMLCanvasElement
  /** The ball, its outline by day and by night, and what it leaves behind when fast. */
  ball: HTMLCanvasElement
  ballDark: HTMLCanvasElement
  blur: HTMLCanvasElement
  names: Names
  mast: Path2D
  jib: Path2D
}

function draw(ctx: CanvasRenderingContext2D, v: Shown, kit: Kit) {
  const { g, frame, phone, dark } = v
  const s = ctx.canvas.width / frame.w
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  const jolt = v.still ? 0 : v.shake
  const jx = Math.sin(g.time * 90) * jolt
  const jy = Math.cos(g.time * 70) * jolt
  ctx.setTransform(s, 0, 0, s, (jx - frame.x) * s, (jy - frame.y) * s)
  ctx.imageSmoothingEnabled = false
  const rect: Rect = (x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }

  // The crane's frame, behind everything: a rail held up at both ends.
  for (const x of [RAIL.from - 62, RAIL.to + 62]) {
    ctx.save()
    ctx.translate(x, 0)
    ctx.strokeStyle = STEEL_LOW
    ctx.lineWidth = 3
    ctx.stroke(kit.mast)
    ctx.restore()
    rect(x - 14, RAIL_Y - 14, 5, GROUND_Y - RAIL_Y + 14, STEEL)
    rect(x + 9, RAIL_Y - 14, 5, GROUND_Y - RAIL_Y + 14, STEEL_LOW)
    rect(x - 28, GROUND_Y - 8, 56, 8, GREY)
  }

  // The tower.
  const hut = TOWER.x - TOWER.half
  rect(hut, ROOF, TOWER.half * 2, GROUND_Y - ROOF, dark ? '#1d1d26' : '#c9ccd4')
  rect(hut - 6, ROOF, TOWER.half * 2 + 12, 6, STEEL)
  rect(TOWER.x - 52, ROOF + 11, 104, 22, dark ? '#0b0b10' : '#4a4e59')
  for (const x of [14, 168]) rect(hut + x, ROOF + 13, 26, 16, GOLD)
  ctx.fillStyle = STEEL
  ctx.textAlign = 'center'
  ctx.font = `700 14px ${MONO}`
  ctx.fillText('OPENLIT', TOWER.x, ROOF + 27)
  const eating = g.bugs.reduce((most, b) => (b.state === 'eat' ? Math.max(most, b.ate) : most), 0)
  for (let i = 0; i < g.panels; i++) {
    // The top one shakes, more and more, while it's being eaten.
    const top = i === g.panels - 1 && eating > 0 && !v.still
    const dx = top ? Math.sin(g.time * 50) * (1 + eating * 1.6) : 0
    drawPanel(ctx, rect, STACK[i], TOWER.x + dx, ROOF - (i + 1) * PANEL.h, kit.names, phone)
  }

  for (const b of g.bugs) drawBug(ctx, b, v)

  // The rail, the robot on its trolley, the chain and the ball.
  ctx.save()
  ctx.translate(TOWER.x, RAIL_Y)
  ctx.strokeStyle = STEEL_LOW
  ctx.lineWidth = 3
  ctx.stroke(kit.jib)
  ctx.restore()
  const from = RAIL.from - 76
  const long = RAIL.to - RAIL.from + 152
  rect(from, RAIL_Y - 14, long, 4, STEEL)
  rect(from, RAIL_Y, long, 6, STEEL)
  const { bot } = kit
  ctx.save()
  ctx.translate(g.x, RAIL_Y - 14)
  if (!v.still) ctx.rotate(-g.vx * 0.00025)
  const [w, h] = [bot.width * 3.2, bot.height * 3.2]
  // A light edge, so it shows at night.
  if (dark)
    for (const [dx, dy] of [
      [-2, 0],
      [2, 0],
      [0, -2],
    ])
      ctx.drawImage(kit.glow, -w / 2 + dx, -h + dy, w, h)
  ctx.drawImage(bot, -w / 2, -h, w, h)
  ctx.restore()
  rect(g.x - 28, RAIL_Y - 16, 56, 24, SLAB.line)
  rect(g.x - 25, RAIL_Y - 13, 50, 18, STEEL)
  rect(g.x - 25, RAIL_Y - 13, 50, 4, GOLD)
  for (const side of [-1, 1]) rect(g.x + side * 17 - 5, RAIL_Y + 2, 10, 8, IRON[1])

  const ball = ballAt(g)
  if (!v.still)
    v.trail.forEach((p, i) => {
      if (!p.fast) return
      const k = (i + 1) / v.trail.length
      const r = EDGE * (0.45 + k * 0.5)
      ctx.globalAlpha = k * 0.35
      ctx.drawImage(kit.blur, p.x - r, p.y - r, r * 2, r * 2)
    })
  ctx.globalAlpha = 1
  for (let i = 1; i < 14; i++) {
    const k = i / 14
    const x = g.x + (ball.x - g.x) * k
    const y = RAIL_Y + 6 + (ball.y - RAIL_Y - 6) * k
    const w = i % 2 ? 7 : 4
    rect(x - w / 2 - 1, y - 6, w + 2, 12, SLAB.line)
    rect(x - w / 2, y - 5, w, 10, GREY)
  }
  const iron = dark ? kit.ballDark : kit.ball
  ctx.drawImage(iron, ball.x - EDGE, ball.y - EDGE, EDGE * 2, EDGE * 2)

  for (const b of v.bits) {
    ctx.globalAlpha = 1 - b.age
    rect(b.x - b.s / 2, b.y - b.s / 2, b.s, b.s, b.fill)
  }
  ctx.textAlign = 'center'
  for (const p of v.pops) {
    const size = (phone ? 24 : 18) + Math.min(5, p.big) * 5
    ctx.font = `700 ${size}px ${MONO}`
    ctx.globalAlpha = Math.min(1, (1 - p.age) * 2)
    ctx.fillStyle = p.fill === 'ink' ? v.ink : p.fill
    ctx.fillText(p.text, p.x, p.y - (v.still ? 0 : p.age * 46))
  }
  ctx.globalAlpha = 1
}

/** A sprite's shape filled with one colour. */
function shape(sprite: HTMLCanvasElement, fill: string) {
  const ctx = sprite.getContext('2d')
  if (ctx) {
    ctx.globalCompositeOperation = 'source-in'
    ctx.fillStyle = fill
    ctx.fillRect(0, 0, sprite.width, sprite.height)
  }
  return sprite
}

/** A circle in pixels of four. */
function disc(rect: Rect, x: number, y: number, r: number, fill: string) {
  for (let dy = -r; dy < r; dy += 4) {
    const half = Math.round(Math.sqrt(Math.max(0, r * r - (dy + 2) ** 2)) / 2) * 2
    rect(x - half, y + dy, half * 2, Math.min(4, r - dy) + 0.4, fill)
  }
}

/** The iron ball drawn once, at twice its size for sharp screens. */
function bakeBall(edge: string) {
  const c = document.createElement('canvas')
  c.width = c.height = EDGE * 4
  const ctx = c.getContext('2d')
  if (!ctx) return c
  ctx.scale(2, 2)
  ctx.translate(EDGE, EDGE)
  const rect: Rect = (x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }
  disc(rect, 0, 0, EDGE, edge)
  disc(rect, 0, 0, BALL_R, IRON[1])
  disc(rect, -3, -4, BALL_R - 7, IRON[2])
  rect(-12, -13, 9, 5, IRON[3])
  rect(-14, -9, 5, 6, IRON[3])
  return c
}

function drawPanel(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  kind: Kind,
  mid: number,
  y: number,
  names: Names,
  phone: boolean
) {
  const x = mid - PANEL.w / 2
  const { top, bits } = PANEL_ART[kind]
  rect(x, y, PANEL.w, PANEL.h, SLAB.line)
  rect(x + 2, y + 2, PANEL.w - 4, PANEL.h - 4, SLAB.body)
  rect(x + 2, y + 2, PANEL.w - 4, 5, top)
  rect(x + 2, y + PANEL.h - 5, PANEL.w - 4, 3, SLAB.foot)
  for (const [bx, by, bw, bh, fill] of bits) rect(x + 12 + bx, y + 10 + by, bw, bh, fill)
  ctx.font = `700 ${phone ? 18 : 15}px ${MONO}`
  ctx.fillStyle = CREAM
  ctx.textAlign = 'center'
  ctx.fillText(names[kind], mid + (ART_W + 12) / 2, y + PANEL.h / 2 + 8, PANEL.w - ART_W - 28)
}

/** A cost bug: it marches, chews, and spins off when it's hit. */
function drawBug(ctx: CanvasRenderingContext2D, b: Bug, { g, still }: Shown) {
  const beat = still ? 0 : g.time * 9 + b.x * 0.05
  const flying = b.state === 'fly'
  const eats = b.state === 'eat'
  ctx.save()
  ctx.translate(b.x, b.y)
  if (flying && !still) ctx.rotate(b.turn)
  else if (!still) ctx.translate(eats ? Math.sin(beat * 2.4) * 3 : 0, Math.abs(Math.sin(beat)) * -3)
  ctx.scale(b.dir, 1)
  const r: Rect = (x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }
  const step = Math.floor(beat) % 2
  if (b.wings) {
    const flap = Math.floor(beat * 1.6) % 2
    r(-16, flap ? -34 : -24, 16, flap ? 16 : 8, '#8fb8cf')
    r(-13, flap ? -31 : -22, 10, flap ? 10 : 4, CREAM)
  } else
    for (const [i, x] of [-14, -3, 8].entries()) {
      const up = (i + step) % 2 ? 3 : 0
      r(x, 8, 6, 11 - up, SLAB.line)
    }
  r(-20, -14, 40, 26, SLAB.line)
  r(-14, -19, 28, 6, SLAB.line)
  r(-17, -11, 34, 20, RED)
  r(-11, -16, 22, 5, RED)
  r(-17, 4, 34, 5, '#b91c1c')
  r(-9, -13, 6, 5, '#fca5a5')
  // The face, towards the tower.
  if (flying) {
    for (const x of [2, 11]) {
      r(x, -7, 6, 2, SLAB.line)
      r(x + 2, -9, 2, 6, SLAB.line)
    }
  } else {
    r(2, -9, 7, 8, CREAM)
    r(11, -9, 6, 8, CREAM)
    r(6, -6, 3, 5, SLAB.line)
    r(14, -6, 3, 5, SLAB.line)
    r(1, -12, 8, 3, SLAB.line)
    r(11, -12, 7, 3, SLAB.line)
  }
  if (b.armour) {
    // A steel helmet, down to the eyes.
    r(-21, -24, 42, 12, SLAB.line)
    r(-18, -22, 36, 9, GREY)
    r(-18, -22, 36, 3, CREAM)
    r(-3, -29, 6, 7, SLAB.line)
    r(-20, -12, 18, 10, GREY)
  }
  const jaw = eats && step ? 5 : 2
  r(10, 2, 9, jaw + 2, SLAB.line)
  r(12, 2, 2, 3, CREAM)
  r(16, 2, 2, 3, CREAM)
  ctx.restore()
}

export default function WreckGame({
  locale,
  names,
  onExit,
}: {
  locale: Locale
  /** What each panel is called. */
  names: Names
  onExit: () => void
}) {
  const t = COPY[locale]
  const game = useRef<Game>(null)
  const frame = useRef<Frame>(null)
  const restart = useCallback(() => {
    game.current = newGame()
  }, [])
  const shell = useGame(BEST, restart)
  const { canvas, savedEl, multEl, newsEl, waveEl, tipEl } = shell
  const { phase, setMoved, finish, act, seen } = shell

  // The loop, while running. A change of theme or size redraws a paused game too.
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    const parent = el?.parentElement
    if (!el || !ctx || !parent) return
    const g = (game.current ??= newGame())
    const kit: Kit = {
      bot: bake('bot'),
      glow: shape(bake('bot'), CREAM),
      ball: bakeBall(IRON[0]),
      ballDark: bakeBall(CREAM),
      blur: shape(bakeBall(GOLD), GOLD),
      names,
      mast: new Path2D(MAST),
      jib: new Path2D(JIB),
    }
    const fmt = numbers(locale)
    const still = prefersReducedMotion()
    const root = document.documentElement
    let ink = readInk()
    let dark = root.classList.contains('dark')
    let phone = false
    let shake = 0
    /** Seconds the line about the wave stays up. */
    let news = 0
    /** Seconds the world holds still, on a hit. */
    let stop = 0
    const trail: Shown['trail'] = []
    const pops: Pop[] = []
    const bits: Bit[] = []
    let raf = 0
    let last = 0
    let owed = 0

    const burst = (x: number, y: number, fill: string, n: number, far: number, size = 6) => {
      if (still) return
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = far * (0.4 + Math.random() * 0.8)
        const at = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - far * 0.4 }
        bits.push({ ...at, s: size * (0.6 + Math.random() * 0.8), fill, age: 0 })
      }
    }
    const show = (e: Happened) => {
      if (e.type === 'hit') {
        const hard = Math.min(1, e.force / 1000)
        if (!still) stop = Math.max(stop, 0.03 + hard * 0.035)
        shake = Math.min(11, shake + 3 + hard * 5)
        burst(e.x, e.y, RED, 9, 260)
        burst(e.x, e.y, GOLD, 5 + Math.min(8, e.combo * 2), 340, 5)
        const text =
          e.combo > 1 ? `×${e.combo} ${fmt.usdSigned(e.amount)}` : fmt.usdSigned(e.amount)
        const fill = e.combo > 2 ? STEEL : 'ink'
        pops.push({
          x: e.x,
          y: e.y - 34 - (e.combo % 4) * 16,
          text,
          fill,
          big: e.combo - 1,
          age: 0,
        })
      } else if (e.type === 'clang') {
        if (!still) stop = Math.max(stop, 0.05)
        shake = Math.min(11, shake + 4)
        burst(e.x, e.y - 14, CREAM, 8, 300, 5)
        burst(e.x, e.y - 14, GREY, 6, 240, 8)
      } else if (e.type === 'down') burst(e.x, GROUND_Y - 4, GREY, 5, 120)
      else if (e.type === 'eaten') {
        shake = 9
        burst(TOWER.x, ROOF - g.panels * PANEL.h - 17, GREY, 22, 260, 9)
      } else {
        const tip = e.n === ARMOUR_FROM ? t.armour : e.n === FLY_FROM ? t.flyers : ''
        news = tip ? 6.5 : 1.8
        write(waveEl.current, `${GAME[locale].wave} ${fmt.int(e.n)}`)
        write(tipEl.current, tip)
      }
    }

    const paint = () => {
      const f = frame.current
      if (!f) return
      draw(
        ctx,
        {
          g,
          frame: f,
          pops,
          bits,
          trail,
          shake,
          phone,
          still,
          dark,
          ink,
        },
        kit
      )
      write(savedEl.current, fmt.usd(g.saved))
      if (newsEl.current) newsEl.current.style.opacity = news > 0 ? '1' : '0'
      write(multEl.current, g.combo > 1 ? `×${g.combo}` : '')
    }
    const tick = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      if (stop > 0) stop -= dt
      else owed += dt
      const half = (frame.current?.w ?? 720) / 2
      while (owed >= STEP) {
        owed -= STEP
        for (const e of step(g, STEP, half)) show(e)
      }
      const ball = ballAt(g)
      const at = trail.length < 8 ? { x: 0, y: 0, fast: false } : trail.shift()!
      at.x = ball.x
      at.y = ball.y
      at.fast = Math.hypot(ball.vx, ball.vy) > HARD
      trail.push(at)
      shake = Math.max(0, shake - dt * 34)
      news = Math.max(0, news - dt)
      age(pops, (p) => (p.age += dt))
      age(bits, (b) => {
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.vy += 900 * dt
        b.age += dt * 1.9
      })
      paint()
      if (g.over) {
        finish(g.saved, g.wave)
        return
      }
      raf = requestAnimationFrame(tick)
    }

    const size = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      if (!width || !height) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      phone = width < 640
      frame.current = frameFor(width, height)
      el.width = Math.round(width * dpr)
      el.height = Math.round(height * dpr)
      paint()
    })
    size.observe(parent)
    const theme = new MutationObserver(() => {
      ink = readInk()
      dark = root.classList.contains('dark')
      paint()
    })
    theme.observe(root, { attributes: true, attributeFilter: ['class'] })
    if (phase === 'run') raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      size.disconnect()
      theme.disconnect()
    }
  }, [canvas, savedEl, multEl, newsEl, waveEl, tipEl, finish, phase, locale, t, names])

  const steer = useCallback(
    (dir: number) => {
      if (game.current) game.current.steer = dir
      if (dir) setMoved(true)
    },
    [setMoved]
  )
  useSteering(seen, steer, act, onExit)

  /** The robot heads for where the finger or mouse is. */
  const aim = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = game.current
    const f = frame.current
    if (!g || !f || g.steer) return
    const r = e.currentTarget.getBoundingClientRect()
    g.target = f.x + ((e.clientX - r.left) / r.width) * f.w
    setMoved(true)
  }

  return (
    <GameShell
      name="wreck"
      game={shell}
      locale={locale}
      t={t}
      canvasClass="touch-pan-y"
      onAim={aim}
      onExit={onExit}
    />
  )
}
