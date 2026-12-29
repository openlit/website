'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from 'lib/motion'
import { XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameShare } from '@/components/home/game-share'
import {
  age,
  bake,
  bestScore,
  keysElsewhere,
  readInk,
  useAway,
  write,
} from '@/components/home/game-kit'
import { pixelFont } from '@/components/home/pixel-font'
import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/gateway-game'
import {
  BUDGET,
  fire,
  FLOOR,
  HUGE,
  KINDS,
  multiplier,
  MUZZLE,
  newGame,
  SPREAD_FOR,
  steer,
  step,
  STEP,
  type Arena,
  type Block,
  type Game,
  type Happened,
  type Power,
} from 'lib/gateway-game'
import { cn } from 'lib/utils'
import { GAME } from './game-shell'
import { frameFor, type Frame } from './kit'

/*
 * Budget Defender, the gateway page's game: click the signal box and it folds
 * into a cart with the otter at its blaster. AI calls fall from the sky with
 * their prices; a hit makes one cheap and saves the difference, one that lands
 * at full price is overspend. Arrows move and Space shoots; a finger drags the
 * cart and it shoots by itself; Escape leaves.
 *
 * Loaded only when someone heads for the box, so the page pays nothing for it.
 * The rules are in lib/gateway-game.ts; this draws them on a canvas over the
 * scene's own backdrop, and keeps the score and buttons as real text over it.
 * It pauses in a hidden tab or off screen, where the keys go back to the page.
 */

const COPY = words('gateway-game', en)
const BEST = bestScore('openlit:gateway-best-saved')

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
/** Model names, as the blocks show them (KINDS' order, without the huge prompt), and the providers. */
const MODELS = ['gpt-4o', 'claude', 'nova-pro', 'opus']
const PROVIDER_NAMES = ['Anthropic', 'OpenAI', 'Bedrock']

const C = {
  line: '#120c08',
  red: '#ef4444',
  redInk: '#ffb4ad',
  redBody: '#4a1512',
  lime: '#c6f24e',
  limeInk: '#1c2a10',
  gold: '#ffd166',
  orange: '#fa7904',
  cream: '#f6f2ea',
  metal: '#8d93a3',
  light: '#dcdee4',
  dark: '#3a3a46',
  body: '#1d1d26',
  deep: '#0b0b10',
}
const POWER_FACE: Record<Power, string> = {
  cache: C.gold,
  fallback: '#8fb8cf',
  routing: C.lime,
  cap: '#ff9d2e',
}

/** The most of the scene in play: wider than this, the sky is too much to cover. */
const WIDEST = 1040
const MIDDLE = 800
function arenaOf(f: Frame): Arena {
  const half = Math.min(f.w, WIDEST) / 2
  return { left: MIDDLE - half, right: MIDDLE + half, top: f.y }
}

/** The opening, in seconds: the box folds into the cart while the otter leaps over to it. */
const LEAD = 0.9
const OTTER_FROM = 1200
const CART = { w: 92, top: 262 }
const OTTER_Y = 278

type Box = { x0: number; x1: number; top: number }
type Pop = { x: number; y: number; text: string; fill: string; age: number }
type Bit = { x: number; y: number; vx: number; vy: number; fill: string; age: number }
type Labels = {
  prices: string[]
  cheap: string[]
  free: string
  huge: string
  powers: Record<Power, string>
}
type Rect = (x: number, y: number, w: number, h: number, fill: string) => void

type Shown = {
  g: Game
  frame: Frame
  arena: Arena
  lead: number
  pops: Pop[]
  bits: Bit[]
  phone: boolean
  still: boolean
  ink: string
}

function draw(
  ctx: CanvasRenderingContext2D,
  { g, frame, arena, lead, pops, bits, phone, still, ink }: Shown,
  otter: HTMLCanvasElement,
  labels: Labels,
  box: Box
) {
  const s = ctx.canvas.width / frame.w
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.setTransform(s, 0, 0, s, -frame.x * s, -frame.y * s)
  ctx.imageSmoothingEnabled = false
  const rect: Rect = (x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }
  const u = Math.min(1, lead / LEAD)
  const k = 1 - (1 - u) ** 3

  // The rails, laid outwards from the box.
  const reach = ((arena.right - arena.left) / 2) * k
  for (let x = arena.left + 8; x < arena.right; x += 24)
    if (Math.abs(x - MIDDLE) < reach) rect(x, FLOOR - 1, 9, 6, '#4a3424')
  rect(MIDDLE - reach, FLOOR - 4, reach * 2, 3, '#8a8f9c')

  for (const b of g.blocks) {
    // Fading in from the top of the sky, not cut off by its edge.
    ctx.globalAlpha = Math.max(0, Math.min(1, (b.y + KINDS[b.kind].h - arena.top) / 60))
    drawBlock(ctx, rect, b, g, labels, phone, still)
  }
  ctx.globalAlpha = 1

  for (const shot of g.shots) {
    rect(shot.x - 4, shot.y - 2, 8, 18, C.limeInk)
    rect(shot.x - 2, shot.y, 4, 14, C.lime)
    rect(shot.x - 2, shot.y, 4, 5, C.cream)
  }

  for (const d of g.drops) {
    ctx.save()
    ctx.translate(d.x, d.y)
    if (phone) ctx.scale(1.4, 1.4)
    drawPower(ctx, rect, d.power, labels.powers[d.power], ink, still ? 0 : g.time)
    ctx.restore()
  }

  drawPlayer(ctx, rect, g, otter, box, k, u, still)

  for (const b of bits) {
    ctx.globalAlpha = 1 - b.age
    rect(b.x - 3, b.y - 3, 6, 6, b.fill)
  }
  ctx.textAlign = 'center'
  ctx.font = `700 ${phone ? 26 : 17}px ${MONO}`
  for (const p of pops) {
    ctx.globalAlpha = Math.min(1, (1 - p.age) * 2)
    // Kept inside the view, however long the words.
    const half = ctx.measureText(p.text).width / 2 + 10
    const x = Math.max(frame.x + half, Math.min(frame.x + frame.w - half, p.x))
    ctx.fillStyle = p.fill === 'ink' ? ink : p.fill
    ctx.fillText(p.text, x, p.y - (still ? 0 : p.age * 34))
  }
  ctx.globalAlpha = 1
}

/** The box folding into its cart, the otter on its way over or at the blaster. */
function drawPlayer(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  g: Game,
  otter: HTMLCanvasElement,
  box: Box,
  k: number,
  u: number,
  still: boolean
) {
  const to = (a: number, b: number) => a + (b - a) * k
  const w = to(box.x1 - box.x0, CART.w)
  const top = to(box.top, CART.top + 4)
  const mid = to((box.x0 + box.x1) / 2, g.x)
  const recoil = still ? 0 : Math.max(0, g.cooldown - 0.1) * 60

  if (u === 1) {
    // The blaster, over the otter's head; three barrels while routing is on.
    const barrel = (x: number) => {
      rect(x - 7, MUZZLE + 2 + recoil, 14, 50, C.line)
      rect(x - 5, MUZZLE + 4 + recoil, 10, 46, C.metal)
      rect(x - 5, MUZZLE + 4 + recoil, 3, 46, C.light)
      rect(x - 7, MUZZLE + 2 + recoil, 14, 6, g.spread > 0 ? C.lime : C.orange)
    }
    if (g.spread > 0) for (const x of [-20, 20]) barrel(g.x + x)
    barrel(g.x)
    if (g.cooldown > 0.14 && !still) {
      rect(g.x - 8, MUZZLE - 10, 16, 10, C.gold)
      rect(g.x - 4, MUZZLE - 16, 8, 14, C.cream)
    }
  }
  const x = OTTER_FROM + (g.x - OTTER_FROM) * u
  const y = FLOOR + (OTTER_Y - FLOOR) * u - 190 * 4 * u * (1 - u)
  ctx.save()
  ctx.translate(x, y)
  if (g.over) ctx.rotate(-0.2)
  ctx.drawImage(otter, -otter.width * 2, -otter.height * 4, otter.width * 4, otter.height * 4)
  ctx.restore()

  rect(mid - w / 2, top, w, FLOOR - 8 - top, C.body)
  rect(mid - w / 2 - 5, top - 8, w + 10, 10, C.orange)
  rect(mid - w / 2 + 12, top + 8, w - 24, 14, C.deep)
  ctx.textAlign = 'center'
  ctx.font = `700 11px ${MONO}`
  ctx.fillStyle = C.orange
  ctx.fillText('OPENLIT', mid, top + 19)
  for (const dx of [-w / 2 + 10, w / 2 - 26]) {
    rect(mid + dx, FLOOR - 14, 16, 12, C.line)
    rect(mid + dx + 4, FLOOR - 11, 8, 6, C.metal)
  }

  // The budget cap: a bar over the cart for each miss it will still stop.
  for (let i = 0; i < g.shields; i++) {
    const y = MUZZLE - 24 - i * 8
    rect(g.x - 34, y, 68, 5, POWER_FACE.cap)
  }
  // Triple shot running down.
  if (g.spread > 0) rect(g.x - 40, FLOOR + 10, 80 * (g.spread / SPREAD_FOR), 5, C.lime)
}

/** A falling call: its model and price; once cheap, a small lime one with what it costs now. */
function drawBlock(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  b: Block,
  g: Game,
  labels: Labels,
  /** Phones: only the price, big enough to read. */
  phone: boolean,
  still: boolean
) {
  const kind = KINDS[b.kind]
  const middle = b.y + kind.h / 2
  ctx.textAlign = 'center'
  if (b.cheap) {
    const u = still ? 1 : Math.min(1, b.since / 0.2)
    const w = kind.w + (72 - kind.w) * u
    const h = kind.h + (26 - kind.h) * u
    rect(b.x - w / 2 - 3, middle - h / 2 - 3, w + 6, h + 6, C.line)
    rect(b.x - w / 2, middle - h / 2, w, h, b.cheap === 'free' ? C.gold : C.lime)
    if (u < 0.6) return
    ctx.fillStyle = C.limeInk
    ctx.font = `700 ${phone ? 18 : 14}px ${MONO}`
    ctx.fillText(b.cheap === 'free' ? labels.free : labels.cheap[b.kind], b.x, middle + 5)
    return
  }

  const x = b.x - kind.w / 2
  const down = g.outage?.provider === b.provider
  const hit = b.since < 0.07 && !still
  if (down) {
    // Its provider is down: it comes faster, trailing sparks.
    const flick = still ? 0 : Math.floor(g.time * 14) % 2
    for (const [dx, h] of [
      [0.2, 18],
      [0.5, 28],
      [0.8, 16],
    ])
      rect(x + kind.w * dx - 4, b.y - h + flick * 6, 8, h, flick ? C.gold : C.orange)
  }
  rect(x - 3, b.y - 3, kind.w + 6, kind.h + 6, C.line)
  rect(x, b.y, kind.w, kind.h, hit ? C.cream : C.redBody)
  rect(x, b.y, kind.w, 5, down ? C.gold : C.red)
  rect(x, b.y + kind.h - 3, kind.w, 3, C.red)
  if (b.kind === HUGE) {
    ctx.fillStyle = hit ? C.redBody : C.cream
    ctx.font = `700 ${phone ? 19 : 16}px ${MONO}`
    ctx.fillText(labels.huge, b.x, b.y + 26, kind.w - 16)
    ctx.fillStyle = hit ? C.redBody : C.redInk
    ctx.fillText(labels.prices[b.kind], b.x, b.y + 45)
    // What's left of it.
    const share = b.hits / (kind.hits + Math.max(0, g.huge - 1) * 8)
    rect(x + 12, b.y + 52, kind.w - 24, 6, C.deep)
    rect(x + 12, b.y + 52, (kind.w - 24) * share, 6, C.red)
    return
  }
  // Needs one more: cracked.
  if (b.hits < kind.hits) {
    rect(x + 14, b.y + 5, 4, 12, C.line)
    rect(x + 18, b.y + 15, 4, 12, C.line)
    rect(x + 14, b.y + 25, 4, 10, C.line)
  }
  if (phone) {
    ctx.fillStyle = hit ? C.redBody : C.redInk
    ctx.font = `700 22px ${MONO}`
    ctx.fillText(labels.prices[b.kind], b.x, middle + 9)
    return
  }
  ctx.fillStyle = hit ? C.redBody : C.cream
  ctx.font = `600 12px ${MONO}`
  ctx.fillText(MODELS[b.kind], b.x, middle - 1)
  ctx.fillStyle = hit ? C.redBody : C.redInk
  ctx.font = `700 14px ${MONO}`
  ctx.fillText(labels.prices[b.kind], b.x, middle + 14)
}

/** A power-up about (0, 0): a crate in its colour with its mark, its name under it. */
function drawPower(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  power: Power,
  label: string,
  ink: string,
  time: number
) {
  const face = POWER_FACE[power]
  ctx.globalAlpha = 0.25 + 0.12 * Math.sin(time * 7)
  rect(-23, -23, 46, 46, face)
  ctx.globalAlpha = 1
  rect(-17, -17, 34, 34, C.line)
  rect(-14, -14, 28, 28, face)
  rect(-14, -14, 28, 4, C.cream)
  const mark = C.limeInk
  if (power === 'cache') {
    // Two of the same, stacked.
    rect(-8, -6, 12, 9, mark)
    rect(-3, 0, 12, 9, mark)
    rect(-1, 2, 8, 5, face)
  } else if (power === 'fallback') {
    // Down, then across to the next one.
    rect(-9, -7, 4, 13, mark)
    rect(-9, 3, 13, 4, mark)
    rect(3, -1, 4, 12, mark)
    rect(7, 2, 3, 6, mark)
  } else if (power === 'routing') {
    // One in, three out.
    rect(-2, 0, 4, 10, mark)
    rect(-9, 0, 18, 3, mark)
    for (const x of [-10, -2, 6]) rect(x, -8, 4, 10, mark)
  } else {
    // A shield.
    rect(-8, -7, 16, 9, mark)
    rect(-6, 2, 12, 4, mark)
    rect(-3, 6, 6, 4, mark)
  }
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.font = `700 13px ${MONO}`
  ctx.fillText(label, 0, 37)
}

type Phase = 'run' | 'paused' | 'over'
/** A press this soon after losing is the last shot, not "play again". */
const AGAIN_AFTER_MS = 600
/** How long a line of news stays up, in seconds. */
const NEWS_FOR = 2.4

const LEFT = new Set(['ArrowLeft', 'KeyA'])
const RIGHT = new Set(['ArrowRight', 'KeyD'])

export default function GatewayGame({
  locale,
  box: from,
  onExit,
}: {
  locale: Locale
  /** The signal box as the scene draws it, to fold up from. */
  box: Box
  onExit: () => void
}) {
  const t = COPY[locale]
  const w = GAME[locale]
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const savedEl = useRef<HTMLSpanElement>(null)
  const multEl = useRef<HTMLSpanElement>(null)
  const tokensEl = useRef<HTMLSpanElement>(null)
  const overspentEl = useRef<HTMLSpanElement>(null)
  const barEl = useRef<HTMLSpanElement>(null)
  const newsEl = useRef<HTMLParagraphElement>(null)
  const game = useRef<Game>(null)
  const frame = useRef<Frame>(null)
  const lead = useRef(0)
  const overAt = useRef(0)
  const held = useRef(new Set<string>())
  const [phase, setPhase] = useState<Phase>('run')
  const [best, setBest] = useState(BEST.read)
  const [end, setEnd] = useState({ saved: 0, tokens: 0 })
  const [moved, setMoved] = useState(false)

  useEffect(() => box.current?.focus({ preventScroll: true }), [])

  // The loop, while running. A change of theme or size redraws a paused game too.
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    const parent = el?.parentElement
    if (!el || !ctx || !parent) return
    const g = (game.current ??= newGame((from.x0 + from.x1) / 2))
    const otter = bake('otter')
    const fmt = numbers(locale)
    const still = prefersReducedMotion()
    if (still) lead.current = LEAD
    let ink = readInk()
    let phone = false
    const pops: Pop[] = []
    const bits: Bit[] = []
    let raf = 0
    let last = 0
    let owed = 0
    let news = 0
    const labels: Labels = {
      prices: KINDS.map((k) => fmt.usd(k.cost, 2)),
      cheap: KINDS.map((k) => fmt.usd(k.cost * (1 - k.cut), 2)),
      free: t.free,
      huge: t.huge,
      powers: t.powers,
    }

    const say = (text: string) => {
      news = NEWS_FOR
      if (newsEl.current) newsEl.current.textContent = text
    }
    const burst = (x: number, y: number, fill: string, n = 8, far = 170) => {
      if (still) return
      for (let i = 0; i < n; i++) {
        const a = (i * Math.PI * 2) / n
        bits.push({ x, y, vx: Math.cos(a) * far, vy: Math.sin(a) * far, fill, age: 0 })
      }
    }
    const pop = (x: number, y: number, text: string, fill: string) =>
      pops.push({ x, y, text, fill, age: 0 })
    const show = (e: Happened) => {
      if (e.type === 'hit') burst(e.x, e.y, C.red, 4, 90)
      else if (e.type === 'saved') {
        burst(e.x, e.y + 20, C.lime)
        pop(e.x, e.y - 8, fmt.usdSigned(e.amount, 2), 'ink')
      } else if (e.type === 'missed') {
        burst(e.x, FLOOR - 6, C.red, 10, 200)
        pop(e.x, FLOOR - 24, `−${fmt.usd(e.amount, 2)}`, C.red)
      } else if (e.type === 'blocked') {
        burst(e.x, FLOOR - 6, POWER_FACE.cap)
        pop(e.x, FLOOR - 24, t.blocked, 'ink')
      } else if (e.type === 'power') {
        burst(g.x, MUZZLE + 20, POWER_FACE[e.power], 12, 220)
        say(t.got[e.power])
      } else if (e.type === 'down') say(t.down(PROVIDER_NAMES[e.provider]))
      else if (e.type === 'up') {
        // Caught, the fallback has said so already; this is one that came back by itself.
        if (news < NEWS_FOR) say(t.up(PROVIDER_NAMES[e.provider]))
      } else say(t.hugeComes)
    }

    const paint = () => {
      const f = frame.current
      if (!f) return
      draw(
        ctx,
        { g, frame: f, arena: arenaOf(f), lead: lead.current, pops, bits, phone, still, ink },
        otter,
        labels,
        from
      )
      const m = multiplier(g)
      write(savedEl.current, fmt.usd(g.saved, 2))
      write(multEl.current, m > 1 ? `×${m}` : '')
      write(tokensEl.current, fmt.compact(g.tokens))
      write(overspentEl.current, `${fmt.usd(g.overspent, 2)} / ${fmt.usd(BUDGET)}`)
      if (barEl.current)
        barEl.current.style.transform = `scaleX(${Math.min(1, g.overspent / BUDGET)})`
      if (newsEl.current) newsEl.current.style.opacity = news > 0 ? '1' : '0'
    }
    const tick = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      const f = frame.current
      if (lead.current < LEAD) lead.current = Math.min(LEAD, lead.current + dt)
      else if (f) owed += dt
      while (f && owed >= STEP) {
        owed -= STEP
        for (const e of step(g, STEP, arenaOf(f))) show(e)
      }
      news = Math.max(0, news - dt)
      age(pops, (p) => (p.age += dt))
      age(bits, (b) => {
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.age += dt * 2.4
      })
      paint()
      if (g.over) {
        overAt.current = now
        const top = Math.max(BEST.read(), g.saved)
        BEST.save(top)
        setBest((b) => Math.max(b, top))
        setEnd({ saved: g.saved, tokens: g.tokens })
        setPhase('over')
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
      paint()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    if (phase === 'run') raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      size.disconnect()
      theme.disconnect()
    }
  }, [phase, locale, t, from])

  /** Starts again when it's over, carries on when it's paused. */
  const act = useCallback(() => {
    if (phase === 'over') {
      if (performance.now() - overAt.current < AGAIN_AFTER_MS) return
      game.current = newGame(game.current?.x ?? (from.x0 + from.x1) / 2)
    }
    if (phase !== 'run') setPhase('run')
  }, [phase, from])

  const letGo = useCallback(() => {
    held.current.clear()
    const g = game.current
    if (!g) return
    g.dir = 0
    g.target = null
    g.firing = false
  }, [])
  const pause = useCallback(() => {
    letGo()
    setPhase((p) => (p === 'run' ? 'paused' : p))
  }, [letGo])
  const seen = useAway(box, pause)

  useEffect(() => {
    const update = () => {
      const g = game.current
      if (!g) return
      const on = (keys: Set<string>) => [...keys].some((k) => held.current.has(k))
      steer(g, (on(RIGHT) ? 1 : 0) - (on(LEFT) ? 1 : 0))
      g.firing = held.current.has('Space')
    }
    const down = (e: KeyboardEvent) => {
      if (!seen.current || keysElsewhere(e)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') return onExit()
      if (e.code !== 'Space' && !LEFT.has(e.code) && !RIGHT.has(e.code)) return
      e.preventDefault()
      if (e.repeat) return
      held.current.add(e.code)
      if (e.code === 'Space') act()
      setMoved(true)
      if (e.code === 'Space' && game.current) fire(game.current)
      update()
    }
    const up = (e: KeyboardEvent) => {
      if (held.current.delete(e.code)) update()
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [act, onExit, seen])

  /** The cart goes to where the finger or mouse is. */
  const aim = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = game.current
    const f = frame.current
    if (!g || !f) return
    const r = e.currentTarget.getBoundingClientRect()
    g.target = f.x + ((e.clientX - r.left) / r.width) * f.w
  }
  const stopFiring = () => {
    if (game.current) game.current.firing = held.current.has('Space')
  }

  const fmt = numbers(locale)
  const pixel = hasPixelFont(locale) ? pixelFont.className : 'font-bold'
  return (
    <div
      ref={box}
      role="application"
      aria-label={t.name}
      tabIndex={-1}
      className="absolute inset-0 select-none text-shell-fg outline-none"
    >
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={cn(
          'absolute inset-0 h-full w-full cursor-crosshair touch-pan-y transition-opacity duration-200 motion-reduce:transition-none',
          // Behind the words when it stops.
          phase !== 'run' && 'opacity-35'
        )}
        onPointerDown={(e) => {
          if (e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          act()
          aim(e)
          if (game.current) fire(game.current)
          setMoved(true)
        }}
        onPointerMove={(e) => {
          // A mouse steers without a button held; a finger while it's down.
          if (phase === 'run') aim(e)
        }}
        onPointerUp={(e) => {
          // On touch it keeps shooting between drags.
          if (e.pointerType === 'mouse') stopFiring()
        }}
        onPointerCancel={stopFiring}
      />
      <div className="pointer-events-none absolute inset-x-3 top-1 flex items-start justify-between gap-3 sm:inset-x-6 sm:top-3">
        <p className="w-31 bg-shell-bg/85 sm:w-47 -m-1.5 flex flex-col gap-1.5 p-1.5 text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          <span className="flex flex-wrap justify-between gap-x-2 gap-y-1">
            <span>{t.overspent}</span>
            <span
              ref={overspentEl}
              dir="ltr"
              className="font-semibold tabular-nums text-shell-fg"
            />
          </span>
          <span className="block h-2 overflow-hidden bg-shell-border">
            <span
              ref={barEl}
              className="block h-full origin-left bg-[#ef4444] rtl:origin-right"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>
        </p>
        <div className="flex items-start gap-3 sm:gap-4">
          <p className="bg-shell-bg/85 -m-1.5 flex flex-col items-end gap-1.5 p-1.5">
            <span className="flex items-baseline gap-2" dir="ltr">
              <span
                ref={multEl}
                className={cn(pixel, 'text-(--px-orange) text-[11px] sm:text-[15px]')}
              />
              <span
                ref={savedEl}
                className={cn(pixel, 'text-[14px] leading-none sm:text-[22px]')}
              />
            </span>
            <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
              {w.saved} · <span ref={tokensEl} /> {t.tokens}
              {best ? (
                <span className="max-sm:hidden">{` · ${w.best} ${fmt.usd(best, 2)}`}</span>
              ) : null}
            </span>
          </p>
          <Button
            variant="outline"
            size="icon"
            aria-label={w.exit}
            onClick={onExit}
            className="pointer-events-auto bg-shell-bg"
          >
            <XIcon />
          </Button>
        </div>
      </div>
      <p
        ref={newsEl}
        className={cn(
          pixel,
          'pointer-events-none absolute inset-x-4 top-[26%] text-center text-[10px] leading-normal opacity-0 transition-opacity duration-200 sm:top-[22%] sm:text-[13px]',
          phase !== 'run' && 'hidden'
        )}
      />
      {phase === 'run' && !moved ? (
        <div className="pointer-events-none absolute inset-x-4 top-[24%] flex flex-col items-center gap-2 text-center sm:top-[36%] sm:gap-3">
          <p className={cn(pixel, 'text-[10px] leading-normal sm:text-[13px]')}>
            <span className="pointer-coarse:hidden">{t.hint}</span>
            <span className="pointer-fine:hidden">{t.hintTouch}</span>
          </p>
          <p className="max-w-md text-balance text-[13px] leading-snug text-shell-muted-fg sm:text-[14px]">
            {t.goal}
          </p>
        </div>
      ) : null}
      {phase !== 'run' ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center sm:gap-4">
          <p className={cn(pixel, 'text-[13px] leading-none sm:text-[22px]')}>
            {phase === 'over' ? t.over : w.paused}
          </p>
          {phase === 'over' ? (
            <p role="status" className="text-[13px] leading-none sm:text-[15px]">
              {fmt.usd(end.saved, 2)} {w.saved} · {fmt.compact(end.tokens)} {t.tokens}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-2 px-3">
            <Button
              className="pointer-events-auto"
              onClick={() => {
                act()
                box.current?.focus({ preventScroll: true })
              }}
            >
              {phase === 'over' ? w.again : w.resume}
            </Button>
            {phase === 'over' ? (
              <GameShare game="gateway" score={end.saved} locale={locale} />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
