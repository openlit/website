'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { messages, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import {
  GROUND,
  newGame,
  press,
  release,
  START_SPEED,
  step,
  STEP,
  type Call,
  type Game,
  type Technique,
} from 'lib/river-game'
import { cn } from 'lib/utils'
import { PALETTE, SPRITES, type SpriteName } from './pixel-critters'
import { pixelFont } from './pixel-font'
import { FAR, H, NARROW_VW, NARROW_VX, NEAR, peak, VW, VX, W, WATER } from './river-land'

/*
 * The river's game: click the OPENLIT gate and the right bank's otters hop off
 * to the right, the scene sliding after them; one leaps off the bank on rocket
 * boosters. The tokens measured climb by themselves; it boosts over the
 * expensive calls (red) and collects techniques (coins): the gold measuring
 * ones make the tokens climb faster, the lime optimizing ones turn the next
 * call into a small cheap log. Space, the up arrow or a tap boosts, and
 * holding glides; Escape leaves.
 *
 * Loaded only when someone heads for the gate, so the page pays nothing for
 * it. The rules are in lib/river-game.ts; this draws them on one canvas, and
 * keeps the score and buttons as real text over it. It pauses in a hidden tab
 * or off screen, where the keys go back to the page.
 */

const COPY = messages({
  en: {
    name: 'OpenLIT river game. Press Space to boost, Escape to leave.',
    score: 'tokens measured',
    best: (n: string) => `Your best ${n}`,
    rate: (n: number) => `Counting ×${n}`,
    cheaper: 'Next call cheaper',
    hint: 'Space or tap to boost',
    goal: 'Grab the coins to measure more and spend less. Fly over the red calls.',
    collected: (n: string) => `techniques: ${n}`,
    over: 'Over budget!',
    paused: 'Paused',
    again: 'Play again',
    resume: 'Keep going',
    exit: 'Leave the game',
    calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', 'big prompt'],
    measure: ['Traces', 'Evals', 'Token counts', 'Cost per call'],
    optimize: ['Cache hit', 'Cheaper model', 'Shorter prompt', 'Smart routing'],
  },
  zh: {
    name: 'OpenLIT 河流小游戏。按空格键喷射，按 Esc 退出。',
    score: '已计量 token',
    best: (n: string) => `你的最高分 ${n}`,
    rate: (n: number) => `计量 ×${n}`,
    cheaper: '下一次调用更便宜',
    hint: '按空格或点击喷射',
    goal: '收集金币：计量更多，花费更少。飞越红色的调用。',
    collected: (n: string) => `技巧：${n}`,
    over: '超预算了！',
    paused: '已暂停',
    again: '再玩一次',
    resume: '继续',
    exit: '退出游戏',
    calls: ['gpt-4o', 'claude', 'gpt-4o', 'gemini-pro', '超长提示词'],
    measure: ['链路追踪', '评估', 'token 计数', '单次成本'],
    optimize: ['缓存命中', '换便宜模型', '精简提示词', '智能路由'],
  },
})

const BEST_KEY = 'openlit:river-best-tokens'
function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}
function saveBest(n: number) {
  try {
    window.localStorage.setItem(BEST_KEY, String(n))
  } catch {
    // Storage is off: the best lasts as long as the game is open.
  }
}

/** Each call's cost, as the scene's logs have it, and what it falls by once optimized. */
const COSTS = [0.0046, 0.0028, 0.0091, 0.0035, 0.012]
const CUTS = [0.8, 0.75, 0.9, 0.83, 0.66]
/** An optimized call, in seconds: a spark flies to it from the otter, then it shrinks. */
const SPARK = 0.25
const SHRINK = 0.3

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const THEME = {
  far: '--rv-far',
  farTop: '--rv-far-top',
  near: '--rv-near',
  water: '--rv-water',
  edge: '--rv-edge',
  soil: '--rv-soil',
  soil2: '--rv-soil-2',
  splash: '--rv-splash',
  ink: '--shell-foreground',
}
type Colors = Record<keyof typeof THEME, string>
function readColors(): Colors {
  const css = getComputedStyle(document.documentElement)
  return Object.fromEntries(
    Object.entries(THEME).map(([k, v]) => [k, css.getPropertyValue(v).trim()])
  ) as Colors
}

/** A sprite drawn once at one canvas pixel per cell; drawing it is then one drawImage. */
function bake(name: SpriteName) {
  const grid = SPRITES[name]
  const c = document.createElement('canvas')
  c.width = grid[0].length
  c.height = grid.length
  const ctx = c.getContext('2d')
  grid.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (!ctx || !PALETTE[ch]) return
      ctx.fillStyle = PALETTE[ch]
      ctx.fillRect(x, y, 1, 1)
    })
  )
  return c
}

type Words = {
  calls: string[]
  costs: string[]
  cheaper: string[]
  cuts: string[]
  measure: string[]
  optimize: string[]
}
type Pop = { x: number; y: number; text: string; burst: string; age: number }
type View = { scale: number; width: number; height: number }
type Art = {
  otter: HTMLCanvasElement
  bot: HTMLCanvasElement
  flag: HTMLCanvasElement
  far: Path2D
  tops: Path2D
  near: Path2D
}

function makeArt(): Art {
  const far = new Path2D()
  const tops = new Path2D()
  const near = new Path2D()
  for (const p of FAR) {
    far.addPath(new Path2D(peak(p.cx, p.n, WATER, 24, 12)))
    tops.addPath(new Path2D(peak(p.cx, 2, WATER - (p.n - 2) * 12, 24, 12)))
  }
  for (const p of NEAR) near.addPath(new Path2D(peak(p.cx, p.n, WATER, 40, 10)))
  return { otter: bake('otter'), bot: bake('bot'), flag: bake('flag'), far, tops, near }
}

/** The scene's sun rays: from its middle, down, and their size. */
const RAYS = [
  [-2, 30, 4, 12],
  [-2, 110, 4, 12],
  [-46, 74, 12, 4],
  [34, 74, 12, 4],
  [-34, 42, 8, 8],
  [26, 42, 8, 8],
  [-34, 102, 8, 8],
  [26, 102, 8, 8],
]

/** Where the otter runs: a fifth of the way in. */
const playerX = (v: View) => Math.round(v.width * 0.2)

/*
 * The opening, in seconds and in the box's units from the scene as it stood:
 * two hops along the bank, a leap onto the log, and the scene sliding left
 * until the otter is where it plays, already moving at the game's speed.
 */
const LEAD = 1.9
const HOP = 0.36
const LEAP = 0.5
const LANDED = 2 * HOP + LEAP
const BANK_TOP = 270
function opening(v: View) {
  const phone = v.width === NARROW_VW
  return {
    /** Where the scene's view starts on the land, for the hills to line up. */
    from: phone ? NARROW_VX : VX,
    otter: v.width - (phone ? 132 : 36),
    flag: v.width - (phone ? 215 : 119),
    bankEnd: v.width + 130,
    log: v.width + 240,
  }
}
/** How far the scene has slid at t: from rest to START_SPEED, with no jolt at either end. */
function slid(v: View, t: number) {
  const all = opening(v).log - playerX(v)
  const u = Math.min(1, t / LEAD)
  return all * (3 * u * u - 2 * u * u * u) + START_SPEED * LEAD * (u * u * u - u * u)
}
/** An arc from a to b, u of the way through, `high` above the line between them. */
function arc(a: [number, number], b: [number, number], u: number, high: number) {
  const k = Math.max(0, Math.min(1, u))
  return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k - high * 4 * k * (1 - k) }
}

function draw(
  ctx: CanvasRenderingContext2D,
  g: Game,
  v: View,
  art: Art,
  c: Colors,
  pops: Pop[],
  words: Words,
  still: boolean,
  /** Seconds into the opening, and whether the scene is still sliding away underneath. */
  lead: number,
  sliding: boolean
) {
  const dpr = ctx.canvas.width / (v.width * v.scale)
  const s = v.scale * dpr
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  // The scene stands on the bottom of the box, with any extra room as sky.
  const top = ctx.canvas.height - H * s
  ctx.setTransform(s, 0, 0, s, 0, top)
  ctx.imageSmoothingEnabled = false
  const rect = (x: number, y: number, w: number, h: number, fill: string) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }

  const phone = v.width === NARROW_VW
  const land = opening(v)
  const shift = slid(v, lead) + g.distance
  // While the scene slides off, the new stretch of river starts at its right edge.
  const seam = sliding ? Math.max(0, v.width - shift) : 0

  // The scene's sun or moon, staying where it hung.
  const night = document.documentElement.classList.contains('dark')
  const r = night ? 28 : 26
  const sky = v.width === NARROW_VW ? 940 : 1144
  for (let dy = -r; dy < r; dy += 4) {
    const half = Math.floor(Math.sqrt(r * r - (dy + 2) * (dy + 2)) / 4) * 4
    // A hair taller than its row, so no seam shows between rows at any scale.
    rect(sky - half, 76 + dy, half * 2, dy + 4 < r ? 4.6 : 4, night ? '#efe6cf' : '#ffc93c')
  }
  if (!night) {
    for (const [dx, y, w, h] of RAYS) rect(sky + dx, y, w, h, '#ffb020')
    rect(sky - 14, 60, 12, 8, '#ffe089')
  }
  if (night) {
    rect(sky - 12, 64, 8, 8, '#d9cdb0')
    rect(sky + 8, 84, 12, 8, '#d9cdb0')
    rect(sky - 8, 92, 4, 4, '#d9cdb0')
  }

  ctx.save()
  ctx.beginPath()
  ctx.rect(seam, 0, v.width - seam, H)
  ctx.clip()
  // Hills: the scene's own, carrying on; then they slide slower the further they are.
  const hills = (path: Path2D, fill: string, rate: number) => {
    const ease = 150 * (1 - Math.exp(-g.distance / 150))
    const at = land.from + slid(v, lead) + (still ? 0 : ease + g.distance * rate)
    ctx.fillStyle = fill
    for (let x = -(at % W) - W; x < v.width; x += W) {
      ctx.setTransform(s, 0, 0, s, x * s, top)
      ctx.fill(path)
    }
    ctx.setTransform(s, 0, 0, s, 0, top)
  }
  hills(art.far, c.far, 0.06)
  hills(art.tops, c.farTop, 0.06)
  hills(art.near, c.near, 0.16)

  // The river, its nearer ripples sliding faster.
  rect(0, WATER, v.width, H - WATER, c.water)
  rect(0, WATER, v.width, 3, c.edge)
  for (let i = 0; i < 6; i++) {
    const gap = 130 + i * 14
    ctx.globalAlpha = 0.55 - i * 0.06
    for (let x = -((shift * (0.5 + i * 0.12) + i * 47) % gap); x < v.width; x += gap)
      rect(x, WATER + 12 + i * 17, 20 + i * 6, 3, c.edge)
  }
  ctx.globalAlpha = 1

  ctx.restore()

  // The rest of the right bank, and the otter that stays to wave the flag.
  const bank = land.bankEnd - shift
  if (bank > -80) {
    const from = sliding ? Math.max(0, seam - 1) : 0
    rect(from, BANK_TOP, bank - from, H - BANK_TOP, c.soil)
    rect(from, BANK_TOP, bank - from, 8, '#6f8f1f')
    rect(from, BANK_TOP, bank - from, 3, '#a8cf3a')
    rect(from, BANK_TOP + 8, bank - from, 6, c.soil2)
    const edge = land.bankEnd - 60
    const mid = (land.flag + edge) / 2
    const t = lead - 0.15
    const hop =
      t < HOP
        ? arc([land.flag, BANK_TOP], [mid, BANK_TOP], t / HOP, 34)
        : arc([mid, BANK_TOP], [edge, BANK_TOP], t / HOP - 1, 34)
    const cheer = still ? 0 : Math.abs(Math.sin((shift + lead * 200) / 60)) * 10
    ctx.drawImage(art.flag, hop.x - shift - 45, hop.y - 85 - (t > 2 * HOP ? cheer : 0), 90, 85)
  }

  for (const call of g.calls) drawCall(ctx, call, art, words, c.ink, rect, phone, still)

  // The otter on its boosters: a low flame to hover, a long one to climb.
  const x = land.log - slid(v, lead)
  const hover = still || g.over ? 0 : Math.round(Math.sin((g.distance + lead * 400) / 60) * 3)
  const flying = lead >= 2 * HOP && !g.over
  const climbing = lead < LANDED || g.v > 0
  const flicker = still ? 0 : Math.floor((g.distance + lead * 400) / 14) % 3
  const flame = !flying
    ? 0
    : climbing
      ? 34 + flicker * 6
      : g.up > 0 && !g.held
        ? 8
        : 16 + flicker * 3
  // Close to the water, the boosters kick up spray.
  if (flying && lead >= LANDED && g.up < 40) {
    for (const side of [-1, 1]) {
      const out = 44 + flicker * 9
      rect(x + side * out - 3, GROUND + 18 - flicker * 4, 6, 6, c.splash)
      rect(x + side * (out - 16) - 2, GROUND + 22 - flicker * 2, 5, 5, c.splash)
    }
  }
  const stretch = still || g.up === 0 ? 0 : Math.max(-0.06, Math.min(0.1, g.v / 8000))
  ctx.save()
  if (lead < LANDED) {
    // Still in the opening: hop, hop, leap.
    const start: [number, number] = [land.otter, BANK_TOP]
    const edge: [number, number] = [land.bankEnd - 34, BANK_TOP]
    const mid: [number, number] = [(start[0] + edge[0]) / 2, BANK_TOP]
    const at =
      lead < HOP
        ? arc(start, mid, lead / HOP, 34)
        : lead < 2 * HOP
          ? arc(mid, edge, lead / HOP - 1, 34)
          : arc(edge, [land.log, GROUND - 6], (lead - 2 * HOP) / LEAP, 90)
    ctx.translate(at.x - shift, at.y)
  } else {
    ctx.translate(x, GROUND - g.up - 6 + (g.up === 0 ? hover : 0))
    if (g.over) ctx.rotate(-0.25)
    else if (!still && g.up > 0) ctx.rotate(Math.max(-0.1, Math.min(0.1, -g.v / 8000)))
    ctx.scale(1 - stretch, 1 + stretch)
  }
  drawBoosters(rect, flame)
  ctx.drawImage(art.otter, -45, -85, 90, 85)
  ctx.restore()

  // From the otter to the call its coin made cheaper.
  if (!still) {
    for (const call of g.calls) {
      if (!call.cheap || !call.cut || call.cut > SPARK) continue
      for (let i = 0; i < 6; i++) {
        const u = call.cut / SPARK - i * 0.07
        if (u < 0) break
        const at = arc([x, GROUND - g.up - 45], [call.x + call.w / 2, GROUND - 10], u, 40)
        const size = (phone ? 20 : 14) - i * 2
        rect(at.x - size / 2, at.y - size / 2, size, size, i ? COIN.optimize.face : '#f6f2ea')
      }
    }
  }

  for (const t of g.techniques) {
    const bob = still || g.over ? 0 : Math.sin((g.distance + t.x) / 45) * 5
    // Bigger on phones, where the whole scene is small.
    ctx.save()
    ctx.translate(t.x, GROUND - t.y + bob)
    if (phone) ctx.scale(1.4, 1.4)
    drawTechnique(ctx, t.sort, words[t.sort][t.kind], c.ink, rect, still ? 0 : g.distance)
    ctx.restore()
  }

  ctx.textAlign = 'center'
  ctx.font = `700 ${phone ? 26 : 16}px ${MONO}`
  for (const p of pops) {
    ctx.globalAlpha = Math.max(0, 1 - p.age)
    ctx.fillStyle = c.ink
    const y = p.y - (still ? 0 : p.age * 36)
    // Kept inside the box, however long the words.
    const half = ctx.measureText(p.text).width / 2 + 12
    ctx.fillText(p.text, Math.max(half, p.x), Math.max(phone ? 130 : 24, y))
    // The coin bursts where it was caught.
    if (still) continue
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      const far = 20 + p.age * 70
      rect(p.x + Math.cos(a) * far - 3, p.y + 50 + Math.sin(a) * far - 3, 6, 6, p.burst)
    }
  }
  ctx.globalAlpha = 1
}

type Rect = (x: number, y: number, w: number, h: number, fill: string) => void

/** A floating log, as the scene draws them, its end and top in a colour that says what it is. */
function wood(rect: Rect, x: number, y: number, w: number, h: number, end: string, cheap: boolean) {
  rect(x - 4, y + h + 2, w + 8, 4, '#06111a')
  rect(x, y, w, h, cheap ? '#6b4423' : '#5f3519')
  rect(x, y, w, 6, end)
  rect(x, y, 10, h, '#ecd7b4')
  rect(x + 3, y + 8, 4, h - 14, '#8a5530')
  rect(x + w - 4, y, 4, h, end)
}

/**
 * A call: a big log with its model and cost, some with a bot riding. Optimized,
 * it shrinks to a small one low in the water, its old and new cost over it.
 */
function drawCall(
  ctx: CanvasRenderingContext2D,
  call: Call,
  art: Art,
  words: Words,
  ink: string,
  rect: Rect,
  /** Phones: only the cost, big enough to read. */
  phone: boolean,
  still: boolean
) {
  ctx.textAlign = 'left'
  ctx.font = phone ? `700 18px ${MONO}` : `12px ${MONO}`
  const cost = words.costs[call.kind]
  const lime = COIN.optimize.face
  const u = !call.cheap ? 0 : still ? 1 : Math.max(0, Math.min(1, (call.cut - SPARK) / SHRINK))
  const big = call.bot
    ? { x: call.x - 26, y: GROUND, w: 102, h: 28 }
    : { x: call.x, y: GROUND - call.h, w: call.w, h: call.h + 30 }

  if (u === 0) {
    wood(rect, big.x, big.y, big.w, big.h, '#ef4444', false)
    if (call.bot) ctx.drawImage(art.bot, call.x - 10, GROUND - 65, 70, 65)
    else if (!phone) {
      ctx.fillStyle = '#ecd7b4'
      ctx.fillText(words.calls[call.kind], call.x + 17, big.y + 27)
    }
    ctx.fillStyle = '#ff8f85'
    if (call.bot) ctx.fillText(cost, call.x - (phone ? 11 : 8), GROUND + (phone ? 22 : 20))
    else ctx.fillText(cost, call.x + (phone ? 15 : 17), big.y + (phone ? 41 : 47))
    return
  }

  const mid = call.x + call.w / 2
  const k = 1 - (1 - u) ** 3
  const to = (a: number, b: number) => a + (b - a) * k
  const x = to(big.x, mid - 34)
  const y = to(big.y, GROUND + 36)
  wood(rect, x, y, to(big.w, 68), to(big.h, 24), lime, true)
  if (u < 1) {
    // The bot hops off as its log goes; sparks fly where the coin's landed.
    if (call.bot) {
      const size = 1 - k
      ctx.drawImage(art.bot, mid - 35 * size, y - 65 * size, 70 * size, 65 * size)
    }
    ctx.globalAlpha = 1 - u
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      const far = 30 + k * 50
      rect(mid + Math.cos(a) * far - 4, GROUND - 10 + Math.sin(a) * far - 4, 8, 8, lime)
    }
    ctx.globalAlpha = 1
    // Its words come once it's nearly small.
    if (u < 0.4) return
  }
  ctx.textAlign = 'center'
  ctx.fillStyle = lime
  ctx.fillText(words.cuts[call.kind], mid + 3, GROUND + (phone ? 55 : 53))

  // What it cost, struck out, and what it costs now.
  ctx.font = `700 ${phone ? 22 : 14}px ${MONO}`
  const now = ` → ${words.cheaper[call.kind]}`
  const was = ctx.measureText(cost).width
  const left = mid - (was + ctx.measureText(now).width) / 2
  ctx.textAlign = 'left'
  ctx.fillStyle = ink
  ctx.fillText(now, left + was, GROUND + 26)
  ctx.globalAlpha = 0.7
  ctx.fillText(cost, left, GROUND + 26)
  ctx.globalAlpha = 1
  rect(left - 2, GROUND + (phone ? 18 : 21), was + 4, 2, '#ef4444')
}

const COIN = {
  measure: { face: '#ffd166', rim: '#fa7904', ink: '#5f3519' },
  optimize: { face: '#c6f24e', rim: '#6f8f1f', ink: '#1c2a10' },
}

/** Two rocket boosters behind the otter, with a flame this long. */
function drawBoosters(rect: Rect, flame: number) {
  // The strap that holds them on.
  rect(-34, -46, 66, 6, '#3a3a46')
  for (const x of [-46, 28]) {
    if (flame) {
      rect(x + 1, -20, 14, flame * 0.6, '#fa7904')
      rect(x + 4, -20, 8, flame, '#fa7904')
      rect(x + 4, -20, 8, flame * 0.6, '#ffd166')
      rect(x + 6, -20, 4, flame * 0.35, '#f6f2ea')
    }
    rect(x - 2, -64, 20, 42, '#120c08')
    rect(x + 2, -70, 12, 8, '#120c08')
    rect(x + 4, -67, 8, 6, '#fa7904')
    rect(x, -62, 16, 36, '#8d93a3')
    rect(x + 2, -62, 4, 36, '#dcdee4')
    rect(x, -46, 16, 5, '#fa7904')
    rect(x + 2, -26, 12, 6, '#3a3a46')
  }
}

/** A technique: a glowing coin about (0, 0), gold for measuring, lime for optimizing, its name under it. */
function drawTechnique(
  ctx: CanvasRenderingContext2D,
  sort: Technique['sort'],
  label: string,
  ink: string,
  rect: Rect,
  distance: number
) {
  const { face, rim, ink: mark } = COIN[sort]
  const disc = (r: number, fill: string) => {
    for (let dy = -r; dy < r; dy += 4) {
      const half = Math.round(Math.sqrt(r * r - (dy + 2) * (dy + 2)) / 4) * 4
      rect(-half, dy, half * 2, dy + 4 < r ? 4.6 : 4, fill)
    }
  }
  ctx.globalAlpha = 0.22 + 0.1 * Math.sin(distance / 50)
  disc(32, face)
  ctx.globalAlpha = 1
  disc(24, rim)
  disc(20, face)
  rect(-12, -14, 8, 4, '#f6f2ea')
  rect(-16, -10, 4, 8, '#f6f2ea')
  if (sort === 'measure') {
    // Bars going up.
    rect(-9, 2, 5, 8, mark)
    rect(-2, -4, 5, 14, mark)
    rect(5, -10, 5, 20, mark)
  } else {
    // An arrow going down.
    rect(-3, -11, 6, 12, mark)
    rect(-10, 0, 20, 4, mark)
    rect(-6, 4, 12, 4, mark)
    rect(-2, 8, 4, 4, mark)
  }
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.font = `700 13px ${MONO}`
  ctx.fillText(label, 0, 44)
}

type Phase = 'run' | 'paused' | 'over'
/** A press this soon after losing is the last jump, not "play again". */
const AGAIN_AFTER_MS = 500

export default function RiverGame({
  locale,
  onExit,
  onSlide,
}: {
  locale: Locale
  onExit: () => void
  /** Slides the scene underneath left by this many pixels; null once it's gone. */
  onSlide: (px: number | null) => void
}) {
  const t = COPY[locale]
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const scoreEl = useRef<HTMLSpanElement>(null)
  const rateEl = useRef<HTMLSpanElement>(null)
  const game = useRef<Game>(null)
  const overAt = useRef(0)
  const lead = useRef(0)
  const sliding = useRef(true)
  const [phase, setPhase] = useState<Phase>('run')
  const [best, setBest] = useState(readBest)
  const [end, setEnd] = useState({ tokens: 0, collected: 0 })
  const [jumped, setJumped] = useState(false)

  useEffect(() => box.current?.focus({ preventScroll: true }), [])

  // The loop, while running. A change of theme or size redraws a paused game too.
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    const parent = el?.parentElement
    if (!el || !ctx || !parent) return
    const g = (game.current ??= newGame())
    const art = makeArt()
    const fmt = numbers(locale)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let colors = readColors()
    // No opening under reduced motion: straight onto the log.
    if (still) lead.current = LEAD
    if (still) sliding.current = false
    if (!sliding.current) onSlide(null)
    let view: View = { scale: 1, width: VW, height: H }
    let pops: Pop[] = []
    let frame = 0
    let last = 0
    let owed = 0
    let shown = -1
    let rate = 0
    const words: Words = {
      calls: t.calls,
      costs: COSTS.map((n) => fmt.usd(n, 4)),
      cheaper: COSTS.map((n, i) => fmt.usd(n * (1 - CUTS[i]), 4)),
      cuts: CUTS.map((n) => `−${Math.round(n * 100)}%`),
      measure: t.measure,
      optimize: t.optimize,
    }

    const paint = () => {
      draw(ctx, g, view, art, colors, pops, words, still, lead.current, sliding.current)
      if (sliding.current) {
        const shift = slid(view, lead.current) + g.distance
        if (shift >= view.width) sliding.current = false
        onSlide(sliding.current ? shift * view.scale : null)
      }
      const tokens = Math.floor(g.tokens)
      if (tokens !== shown && scoreEl.current) {
        shown = tokens
        scoreEl.current.textContent = fmt.int(tokens)
      }
      if (g.rate !== rate && rateEl.current) {
        rate = g.rate
        // Nothing to say until a measuring technique speeds it up.
        rateEl.current.textContent = rate > 1 ? `${t.rate(rate)} · ` : ''
      }
    }
    const tick = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      if (lead.current < LEAD) lead.current = Math.min(LEAD, lead.current + dt)
      else owed += dt
      while (owed >= STEP) {
        owed -= STEP
        for (const got of step(g, STEP, playerX(view), view.width))
          pops.push({
            x: playerX(view),
            y: GROUND - g.up - 100,
            text: got.sort === 'measure' ? t.rate(g.rate) : t.cheaper,
            burst: COIN[got.sort].face,
            age: 0,
          })
      }
      pops = pops.map((p) => ({ ...p, age: p.age + dt * 0.9 })).filter((p) => p.age < 1)
      paint()
      if (g.over) {
        overAt.current = now
        const tokens = Math.floor(g.tokens)
        const top = Math.max(readBest(), tokens)
        saveBest(top)
        setBest((b) => Math.max(b, top))
        setEnd({ tokens, collected: g.collected })
        setPhase('over')
        return
      }
      frame = requestAnimationFrame(tick)
    }

    const size = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      if (!width || !height) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const units = width < 640 ? NARROW_VW : VW
      view = { scale: width / units, width: units, height }
      el.width = Math.round(width * dpr)
      el.height = Math.round(height * dpr)
      paint()
    })
    size.observe(parent)
    const theme = new MutationObserver(() => {
      colors = readColors()
      paint()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    if (phase === 'run') frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      theme.disconnect()
    }
  }, [phase, locale, t, onSlide])

  /** The one control: jump, or carry on when it's paused or over. */
  const act = useCallback(() => {
    const g = game.current
    if (!g) return
    if (phase === 'over') {
      if (performance.now() - overAt.current < AGAIN_AFTER_MS) return
      game.current = newGame()
      setPhase('run')
      return
    }
    // Carrying on jumps too: it may have paused right in front of a call.
    if (phase === 'paused') setPhase('run')
    if (lead.current < LEAD) return
    press(g)
    setJumped(true)
  }, [phase])
  const letGo = useCallback(() => {
    if (game.current) release(game.current)
  }, [])

  // On screen and in the tab, the keys play; otherwise the game waits and the keys are the page's.
  const seen = useRef(true)
  useEffect(() => {
    const pause = () => {
      letGo()
      setPhase((p) => (p === 'run' ? 'paused' : p))
    }
    const hidden = () => document.hidden && pause()
    const io = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting
        if (!e.isIntersecting) pause()
      },
      { threshold: 0.25 }
    )
    if (box.current) io.observe(box.current)
    document.addEventListener('visibilitychange', hidden)
    window.addEventListener('blur', pause)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', hidden)
      window.removeEventListener('blur', pause)
    }
  }, [letGo])

  useEffect(() => {
    const isJump = (e: KeyboardEvent) => e.code === 'Space' || e.code === 'ArrowUp'
    const down = (e: KeyboardEvent) => {
      // A field, a dialog or another control has the keyboard: leave it alone.
      const at = e.target instanceof Element ? e.target : null
      const elsewhere = at?.closest(
        'input, textarea, select, button, a, [role="dialog"], [role="menu"]'
      )
      if (!seen.current || elsewhere) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') onExit()
      else if (isJump(e)) {
        e.preventDefault()
        if (!e.repeat) act()
      }
    }
    const up = (e: KeyboardEvent) => isJump(e) && letGo()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [act, letGo, onExit])

  const fmt = numbers(locale)
  const pixel = locale === 'en' ? pixelFont.className : 'font-bold'
  return (
    <div
      ref={box}
      role="application"
      aria-label={t.name}
      tabIndex={-1}
      className="absolute inset-0 touch-manipulation text-shell-fg outline-none"
    >
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full cursor-pointer"
        onPointerDown={(e) => {
          if (e.button === 0) act()
        }}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onPointerLeave={letGo}
      />
      <div className="pointer-events-none absolute inset-x-3 top-1 flex items-start justify-end gap-3 sm:inset-x-6 sm:top-3 sm:gap-4">
        <p className="flex flex-col items-end gap-1.5">
          <span ref={scoreEl} className={cn(pixel, 'text-[14px] leading-none sm:text-[22px]')}>
            0
          </span>
          <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
            <span ref={rateEl} className="text-(--px-orange) font-semibold" />
            {t.score}
            {/* On phones the line would run under the otter. */}
            {best ? <span className="max-sm:hidden">{` · ${t.best(fmt.int(best))}`}</span> : null}
          </span>
        </p>
        <Button
          variant="outline"
          size="icon"
          aria-label={t.exit}
          onClick={onExit}
          className="pointer-events-auto bg-shell-bg"
        >
          <XIcon />
        </Button>
      </div>
      {phase === 'run' && !jumped ? (
        <div className="pointer-events-none absolute inset-x-4 top-[26%] flex flex-col items-center gap-2 text-center sm:gap-3">
          <p className={cn(pixel, 'text-[10px] leading-none sm:text-[13px]')}>{t.hint}</p>
          {/* No room on phones, where the plates speak for themselves. */}
          <p className="text-[14px] leading-tight text-shell-muted-fg max-sm:hidden">{t.goal}</p>
        </div>
      ) : null}
      {phase !== 'run' ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center sm:gap-4">
          <p className={cn(pixel, 'text-[13px] leading-none sm:text-[22px]')}>
            {phase === 'over' ? t.over : t.paused}
          </p>
          {phase === 'over' ? (
            // Phones have no room for it twice: the score above says it.
            <p role="status" className="text-[15px] leading-none max-sm:sr-only">
              {fmt.int(end.tokens)} {t.score} · {t.collected(fmt.int(end.collected))}
            </p>
          ) : null}
          <Button
            className="pointer-events-auto"
            onClick={() => {
              act()
              box.current?.focus({ preventScroll: true })
            }}
          >
            {phase === 'over' ? t.again : t.resume}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
