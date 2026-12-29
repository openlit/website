'use client'

import { useCallback, useEffect, useRef } from 'react'
import { prefersReducedMotion } from 'lib/motion'
import { age, bake, bakeGrid, bestScore, useSteering, write } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/ghost-game'
import {
  BIG_FROM,
  coinsLeft,
  EDGE,
  KINDS,
  LAMP,
  newGame,
  REACH,
  SHY_FROM,
  SPREAD,
  step,
  STEP,
  type Game,
  type Ghost,
  type Happened,
} from 'lib/ghost-game'
import { GAME, GameShell, useGame } from './game-shell'
import { frameFor, GROUND, type Frame } from './kit'
import {
  clearOf,
  FLOORS,
  FURNITURE,
  GOLD,
  HOUSE,
  LADDER_X,
  LINE,
  LOOK,
  NIGHT,
  ROOF,
  ROOM,
  roomAt,
  WOOD,
  type Kind,
} from './house'

/*
 * Ghost Hunt, the Explore page's game: click the roof's sign and the lights
 * go out. Ghosts slip in for the coins; hold the otter's lantern on one until
 * it bursts. The mouse, a finger or the arrow keys aim it, Escape leaves.
 *
 * Loaded only when someone heads for the sign, so the page pays nothing for
 * it. The rules are in lib/ghost-game.ts; this draws them on a canvas over the
 * scene's own backdrop, and keeps the score and buttons as real text over it.
 * It pauses in a hidden tab or off screen, where the keys go back to the page.
 */

const COPY = words('ghost-game', en)
const BEST = bestScore('openlit:ghost-best-saved')

const MONO = 'ui-monospace, SFMono-Regular, Menlo, "PingFang SC", "Noto Sans SC", monospace'
const RED = '#ef4444'
const CREAM = '#f6f2ea'

/** What's in each room, and where its coins lie. */
const ROOMS: Kind[] = ['model', 'retrieval', 'model', 'tool', 'model', 'tool']
const HEAPS = ROOMS.map((_, i) => ({
  x: roomAt(i).x + clearOf(i) - 40,
  y: roomAt(i).y + ROOM.h - 8,
}))

/** The house's picture: the part of the scene it covers. */
const VIEW = { x: 446, y: -20, w: 708, h: 324 }

const BODY = [
  '___kkkkkk___',
  '__kwwwwwwk__',
  '_kwwwwwwwwk_',
  'kwwwwwwwwwwk',
  'kwwkkwwkkwwk',
  'kwwkkwwkkwwk',
  'kwwwwwwwwwwk',
  'kwwwwkkwwwsk',
  'kwwwwkkwwwsk',
  'kwwwwwwwwssk',
  'kwwwwwwwsssk',
]
const HEMS = [
  ['kwwkwwwwkssk', '_kk_kkkk_kk_'],
  ['kwkwwkkwwksk', '_k_kk__kk_k_'],
]
const COLORS = {
  calm: { k: LINE, w: '#cfd8ff', s: '#9aa6e0' },
  thief: { k: LINE, w: '#ffb8a8', s: '#e0806e' },
  shy: { k: LINE, w: '#b6f0d2', s: '#6fc7a0' },
  hot: { k: '#fa7904', w: '#fff6dc', s: GOLD },
}
/** The same face, its eyes nearly shut. */
const DROWSY = BODY.map((row, i) => (i === 4 ? BODY[3] : row))
type Mood = keyof typeof COLORS

type Pop = { x: number; y: number; text: string; fill: string; big: number; age: number }
type Bit = { x: number; y: number; vx: number; vy: number; s: number; fill: string; age: number }
/** A coin on its way back to its room. */
type Flight = { x: number; y: number; room: number; age: number }
type Rect = (x: number, y: number, w: number, h: number, fill: string) => void

type Kit = {
  otter: HTMLCanvasElement
  ghosts: Record<Mood, HTMLCanvasElement[]>
  drowsy: HTMLCanvasElement[]
  lit: HTMLCanvasElement
  dark: HTMLCanvasElement
}
type Shown = {
  g: Game
  frame: Frame
  pops: Pop[]
  bits: Bit[]
  flights: Flight[]
  shake: number
  phone: boolean
  still: boolean
}

const painter =
  (ctx: CanvasRenderingContext2D): Rect =>
  (x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }

/** The house drawn once, at twice its size: with its lights on, or off. */
function bakeHouse(lit: boolean) {
  const c = document.createElement('canvas')
  c.width = VIEW.w * 2
  c.height = VIEW.h * 2
  const ctx = c.getContext('2d')
  if (!ctx) return c
  ctx.setTransform(2, 0, 0, 2, -VIEW.x * 2, -VIEW.y * 2)
  ctx.imageSmoothingEnabled = false
  const rect = painter(ctx)
  const { x, w, top } = HOUSE
  rect(x + 96, -10, 34, 60, LINE)
  rect(x + 99, -7, 28, 57, '#9a4a2a')
  rect(x + 92, -14, 42, 8, LINE)
  for (const [inset, y, fill] of ROOF) {
    rect(x + inset - 3, y - 3, w - inset * 2 + 6, 18, LINE)
    rect(x + inset, y, w - inset * 2, 12, fill)
  }
  rect(x - 3, top, w + 6, GROUND - top, LINE)
  rect(x, top, w, GROUND - top, WOOD)
  const bot = bake('bot')
  ROOMS.forEach((kind, i) => {
    const r = roomAt(i)
    rect(r.x, r.y, ROOM.w, ROOM.h, LOOK[kind].wall)
    rect(r.x, r.y + ROOM.h - 6, ROOM.w, 6, 'rgba(0,0,0,0.25)')
    ctx.save()
    ctx.translate(r.x + 4, r.y + ROOM.h)
    if (kind === 'model')
      ctx.drawImage(bot, 36 - bot.width * 1.5, -22 - bot.height * 3, bot.width * 3, bot.height * 3)
    for (const [d, fill] of FURNITURE[kind]) {
      ctx.fillStyle = fill
      ctx.fill(new Path2D(d))
    }
    ctx.restore()
  })
  // The ladder.
  const from = FLOORS[1] + ROOM.h - 26
  const to = FLOORS[0] + ROOM.h
  for (const side of [-11, 7]) rect(LADDER_X + side, from, 4, to - from, '#e0a868')
  for (let i = 0; i < 11; i++) rect(LADDER_X - 7, from + 8 + i * 12, 14, 3, '#a8703a')
  if (!lit) {
    ctx.globalAlpha = 0.76
    for (let i = 0; i < ROOMS.length; i++) rect(roomAt(i).x, roomAt(i).y, ROOM.w, ROOM.h, NIGHT)
  }
  return c
}

function drawCoin(rect: Rect, x: number, y: number) {
  rect(x - 6, y - 8, 12, 16, '#b7791f')
  rect(x - 8, y - 6, 16, 12, '#b7791f')
  rect(x - 6, y - 6, 12, 12, GOLD)
  rect(x - 2, y - 4, 4, 8, '#b7791f')
}

/** A room's coins, piled two at the bottom. */
function drawHeaps(rect: Rect, g: Game) {
  g.coins.forEach((n, room) => {
    const { x, y } = HEAPS[room]
    // Being robbed, it rattles.
    const robbed = g.ghosts.some((b) => b.state === 'grab' && b.room === room && !b.lit)
    const dx = robbed ? Math.sin(g.time * 60) * 2 : 0
    for (let i = 0; i < n; i++) {
      const row = i < 2 ? 0 : i < 4 ? 1 : 2
      drawCoin(rect, x + dx + (i % 2 ? 9 : -9) * (n === 1 ? 0 : 1), y - row * 14)
    }
  })
}

function draw(ctx: CanvasRenderingContext2D, v: Shown, kit: Kit) {
  const { g, frame, still } = v
  const s = ctx.canvas.width / frame.w
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  const jolt = still ? 0 : v.shake
  const jx = Math.sin(g.time * 90) * jolt
  const jy = Math.cos(g.time * 70) * jolt
  ctx.setTransform(s, 0, 0, s, (jx - frame.x) * s, (jy - frame.y) * s)
  const rect = painter(ctx)

  ctx.imageSmoothingEnabled = true
  ctx.drawImage(kit.dark, VIEW.x, VIEW.y, VIEW.w, VIEW.h)
  ctx.globalAlpha = 0.5
  drawHeaps(rect, g)
  ctx.globalAlpha = 1

  // The beam: inside it the lights are on. It stops at the ground.
  ctx.save()
  ctx.beginPath()
  ctx.rect(frame.x - 20, frame.y - 20, frame.w + 40, GROUND - frame.y + 20)
  ctx.clip()
  // It fades out by the top of the scene, never cut off there.
  const up = Math.max(...[-SPREAD, 0, SPREAD].map((off) => -Math.sin(g.aim + off)), 0.01)
  const reach = Math.min(REACH, (LAMP.y - frame.y) / up)
  const cone = (wide: number) => {
    ctx.beginPath()
    ctx.moveTo(LAMP.x, LAMP.y)
    ctx.arc(LAMP.x, LAMP.y, reach, g.aim - wide, g.aim + wide)
    ctx.closePath()
  }
  ctx.save()
  cone(SPREAD * 1.25)
  ctx.clip()
  ctx.drawImage(kit.lit, VIEW.x, VIEW.y, VIEW.w, VIEW.h)
  drawHeaps(rect, g)
  ctx.restore()
  // Brighter while it has something to burn.
  const lit = g.ghosts.some((b) => b.lit) ? 1.25 : 1
  const bright = still
    ? lit
    : lit * (0.94 + Math.sin(g.time * 23) * 0.04 + Math.sin(g.time * 9) * 0.03)
  const glow = ctx.createRadialGradient(LAMP.x, LAMP.y, 10, LAMP.x, LAMP.y, reach)
  glow.addColorStop(0, `rgba(255, 209, 102, ${0.55 * bright})`)
  glow.addColorStop(0.7, `rgba(255, 209, 102, ${0.2 * bright})`)
  glow.addColorStop(1, 'rgba(255, 209, 102, 0)')
  ctx.fillStyle = glow
  for (const wide of [1.25, 0.7]) {
    cone(SPREAD * wide)
    ctx.fill()
  }
  ctx.restore()

  ctx.imageSmoothingEnabled = false
  for (const b of g.ghosts) drawGhost(ctx, rect, b, g.time, still, kit)

  // The otter, its lantern held up over its head.
  const { otter } = kit
  const w = otter.width * 4
  const left = Math.cos(g.aim) < 0
  ctx.save()
  // A hop on every burst; the lantern keeps still, so the aim does too.
  const hop = still || g.sinceBurst > 0.22 ? 0 : Math.sin((g.sinceBurst / 0.22) * Math.PI) * 5
  ctx.translate(LAMP.x, GROUND - hop)
  if (left) ctx.scale(-1, 1)
  ctx.drawImage(otter, -w / 2, -otter.height * 4, w, otter.height * 4)
  ctx.restore()
  rect(LAMP.x - 11, LAMP.y - 11, 22, 24, LINE)
  rect(LAMP.x - 5, LAMP.y - 15, 10, 4, LINE)
  rect(LAMP.x - 8, LAMP.y - 8, 16, 18, GOLD)
  rect(LAMP.x - 4, LAMP.y - 4, 8, 10, '#fff6dc')

  for (const f of v.flights) {
    const to = HEAPS[f.room]
    const u = f.age * f.age * (3 - 2 * f.age)
    drawCoin(rect, f.x + (to.x - f.x) * u, f.y + (to.y - f.y) * u - Math.sin(u * Math.PI) * 40)
  }
  for (const b of v.bits) {
    ctx.globalAlpha = 1 - b.age
    rect(b.x - b.s / 2, b.y - b.s / 2, b.s, b.s, b.fill)
  }
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  for (const p of v.pops) {
    ctx.font = `700 ${(v.phone ? 26 : 19) + Math.min(5, p.big) * 5}px ${MONO}`
    ctx.globalAlpha = Math.min(1, (1 - p.age) * 2)
    const y = p.y - (still ? 0 : p.age * 46)
    // Outlined, to read over the house and the sky alike.
    ctx.lineWidth = 6
    ctx.strokeStyle = LINE
    ctx.strokeText(p.text, p.x, y)
    ctx.fillStyle = p.fill
    ctx.fillText(p.text, p.x, y)
  }
  ctx.globalAlpha = 1
}

function drawGhost(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  b: Ghost,
  time: number,
  still: boolean,
  kit: Kit
) {
  const beat = still ? 0 : Math.floor(time * 6 + b.id) % 2
  const mood: Mood = b.coin ? 'thief' : b.kind === 'shy' ? 'shy' : 'calm'
  const sleepy = b.kind === 'shy' && b.tired > 0 && b.dart <= 0 && !b.coin
  const sprite = (sleepy ? kit.drowsy : kit.ghosts[mood])[beat]
  const size = (3.7 * KINDS[b.kind].r) / KINDS.plain.r
  const w = sprite.width * size
  const h = sprite.height * size
  const bob = still ? 0 : Math.sin(time * 5 + b.id) * 4
  const jitter = b.lit && !still ? Math.sin(time * 85 + b.id) * (1.5 + b.burnt * 3) : 0
  // It swells as it burns, and stretches on a dart.
  const swell = 1 + b.burnt * 0.14
  const long = b.dart > 0 && !still ? 1.3 : 1
  // Faint in the dark, plain in the light; a thief is always plain.
  ctx.globalAlpha = Math.min(1, b.age * 2.5) * (b.lit || b.coin ? 1 : 0.8)
  ctx.save()
  ctx.translate(b.x + jitter, b.y + bob)
  ctx.save()
  ctx.scale(swell * long, swell / long)
  ctx.drawImage(sprite, -w / 2, -h / 2, w, h)
  // The light fills it from the feet up: full, it bursts.
  const rows = Math.ceil(b.burnt * sprite.height)
  if (rows > 0) {
    const from = sprite.height - rows
    const hot = kit.ghosts.hot[beat]
    ctx.drawImage(hot, 0, from, hot.width, rows, -w / 2, -h / 2 + from * size, w, rows * size)
  }
  ctx.restore()
  if (b.coin) {
    drawCoin(rect, 0, h / 2 - 2)
    // Nearly out of the door with it.
    if (Math.abs(b.x - LAMP.x) > EDGE - 130 && (still || time % 0.3 < 0.18)) {
      rect(-5, -h / 2 - 30, 10, 26, LINE)
      rect(-3, -h / 2 - 28, 6, 13, RED)
      rect(-3, -h / 2 - 12, 6, 6, RED)
    }
  }
  ctx.restore()
  ctx.globalAlpha = 1
}

export default function GhostGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const game = useRef<Game>(null)
  const frame = useRef<Frame>(null)
  const restart = useCallback(() => {
    game.current = newGame(HEAPS)
  }, [])
  const shell = useGame(BEST, restart)
  const { canvas, savedEl, multEl, countEl, newsEl, waveEl, tipEl } = shell
  const { phase, setMoved, finish, act, seen } = shell

  // The loop, while running. A change of size redraws a paused game too.
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    const parent = el?.parentElement
    if (!el || !ctx || !parent) return
    const g = (game.current ??= newGame(HEAPS))
    const pair = (mood: Mood, body = BODY) =>
      HEMS.map((hem) => bakeGrid([...body, ...hem], COLORS[mood]))
    const kit: Kit = {
      otter: bake('otter'),
      ghosts: {
        calm: pair('calm'),
        thief: pair('thief'),
        shy: pair('shy'),
        hot: pair('hot'),
      },
      drowsy: pair('shy', DROWSY),
      lit: bakeHouse(true),
      dark: bakeHouse(false),
    }
    const fmt = numbers(locale)
    const still = prefersReducedMotion()
    let phone = false
    let shake = 0
    /** Seconds the wave's name stays up, and the coin count stays red. */
    let news = 0
    let alarm = 0
    /** Seconds the world holds still, on a burst; and till the next spark. */
    let stop = 0
    let spark = 0
    const pops: Pop[] = []
    const bits: Bit[] = []
    const flights: Flight[] = []
    let raf = 0
    let last = 0
    let owed = 0

    const burst = (x: number, y: number, fill: string, n: number, far: number, size = 6) => {
      if (still) return
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = far * (0.4 + Math.random() * 0.8)
        const at = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - far * 0.3 }
        bits.push({ ...at, s: size * (0.6 + Math.random() * 0.8), fill, age: 0 })
      }
    }
    const show = (e: Happened) => {
      if (e.type === 'burst') {
        if (!still) stop = Math.max(stop, 0.04)
        const big = e.kind === 'big'
        shake = Math.min(9, shake + (big ? 6 : 3) + Math.min(4, e.combo))
        burst(e.x, e.y, COLORS[e.kind === 'shy' ? 'shy' : 'calm'].w, big ? 22 : 12, 260, 8)
        burst(e.x, e.y, GOLD, 5 + Math.min(8, e.combo * 2), 330, 5)
        const cash = fmt.usdSigned(e.amount)
        pops.push({
          x: e.x,
          y: e.y - 26,
          text: e.combo > 1 ? `×${e.combo} ${cash}` : cash,
          fill: e.combo > 2 ? '#ff9d2e' : CREAM,
          big: e.combo - 1,
          age: 0,
        })
        if (e.room !== null) flights.push({ x: e.x, y: e.y, room: e.room, age: 0 })
      } else if (e.type === 'took') burst(HEAPS[e.room].x, HEAPS[e.room].y, RED, 7, 160)
      else if (e.type === 'lost') {
        alarm = 0.8
        const f = frame.current
        const x = f ? Math.max(f.x + 40, Math.min(f.x + f.w - 40, e.x)) : e.x
        pops.push({ x, y: Math.max(40, e.y), text: '−1', fill: RED, big: 1, age: 0 })
      } else {
        const tip = e.n === BIG_FROM ? t.big : e.n === SHY_FROM ? t.shy : ''
        news = tip ? 6.5 : 1.8
        write(tipEl.current, tip)
        write(waveEl.current, `${GAME[locale].wave} ${fmt.int(e.n)}`)
      }
    }

    const paint = () => {
      const f = frame.current
      if (!f) return
      draw(ctx, { g, frame: f, pops, bits, flights, shake, phone, still }, kit)
      write(savedEl.current, fmt.usd(g.saved))
      write(multEl.current, g.combo > 1 ? `×${g.combo}` : '')
      write(countEl.current, fmt.int(coinsLeft(g)))
      if (countEl.current) countEl.current.style.color = alarm > 0 ? RED : ''
      if (newsEl.current) newsEl.current.style.opacity = news > 0 ? '1' : '0'
    }
    const tick = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      if (stop > 0) stop -= dt
      else owed += dt
      while (owed >= STEP) {
        owed -= STEP
        for (const e of step(g, STEP)) show(e)
      }
      // Sparks come off whatever is burning.
      spark -= dt
      if (spark <= 0) {
        spark = 0.05
        for (const b of g.ghosts) if (b.lit) burst(b.x, b.y - 8, GOLD, 1, 120, 5)
      }
      shake = Math.max(0, shake - dt * 34)
      news = Math.max(0, news - dt)
      alarm = Math.max(0, alarm - dt)
      age(pops, (p) => (p.age += dt))
      age(flights, (f) => (f.age += dt * 2.4))
      age(bits, (b) => {
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.vy += 380 * dt
        b.age += dt * 2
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
    if (phase === 'run') raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      size.disconnect()
    }
  }, [canvas, savedEl, multEl, countEl, newsEl, waveEl, tipEl, finish, phase, locale, t])

  const steer = useCallback(
    (dir: number) => {
      if (game.current) game.current.steer = dir
      if (dir) setMoved(true)
    },
    [setMoved]
  )
  useSteering(seen, steer, act, onExit)

  /** The light points at the finger or mouse. */
  const aim = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = game.current
    const f = frame.current
    if (!g || !f || g.steer) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = f.x + ((e.clientX - r.left) / r.width) * f.w - LAMP.x
    const y = f.y + ((e.clientY - r.top) / r.height) * f.h - LAMP.y
    // Right on the lantern there's no telling which way.
    if (Math.hypot(x, y) > 12) g.target = Math.atan2(y, x)
    setMoved(true)
  }

  return (
    <GameShell
      name="ghost"
      game={shell}
      locale={locale}
      t={t}
      count={
        <>
          {/* On phones a coin stands for the words, which would cover the chimney. */}
          <span
            aria-hidden="true"
            className="size-2.5 self-center border-2 border-[#b7791f] bg-[#ffd166] sm:hidden"
          />
          <span className="text-[13px] leading-none text-shell-muted-fg max-sm:sr-only">
            {t.coins}
          </span>
        </>
      }
      canvasClass="cursor-crosshair touch-none"
      onAim={aim}
      onExit={onExit}
    />
  )
}
