'use client'

import { useCallback, type PointerEvent } from 'react'
import { age, bake, bestScore, useSteering } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/topics-game'
import topicsEn from '@/locales/en/ui/topics'
import { clamp } from 'lib/game'
import {
  FIELD,
  HOT_CUTS,
  HOT_FROM,
  MISSES,
  newGame,
  SPAM_FROM,
  step,
  TOPICS,
  topicsAt,
  type Flyer,
  type Game,
  type Happened,
  type Point,
} from 'lib/topics-game'
import { bubble, COLORS, markOf, NINJA, spam } from './bubbles'
import { label, MONO, sign, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, LINE, RED, type Part } from './paint'

/*
 * Topic Slash, the Topics page's game: click the stacks and cut the questions
 * people throw. The blade goes where the mouse or a finger does, or the way
 * the arrow keys point. Escape leaves.
 *
 * Loaded only when someone heads for the stacks, so the page pays nothing for
 * it. The rules are in lib/topics-game.ts; this draws them.
 */

const COPY = words('topics-game', en)
const SCENE = words('topics', topicsEn)
const BEST = bestScore('openlit:topic-slash-best')
const RULES = { newGame, step, wave: (g: Game) => g.level }

/** Where the crowd that throws them stands. */
const CROWD = Array.from({ length: 9 }, (_, i) => 520 + i * 70)
/** The board of what's been cut, where the frame is wide enough for it. */
const BOARD = { x: 1166, y: 40, w: 176, row: 27 }
/** A blade that jumps this far has come from somewhere else. */
const JUMP = 450

/** Half of something cut, falling away from the other. */
type Half = Point & {
  picture: HTMLCanvasElement
  vx: number
  vy: number
  turn: number
  spin: number
  /** The cut's angle, and which side of it this is. */
  angle: number
  side: number
  age: number
}
type Shown = View & {
  g: Game
  halves: Half[]
  /** Where the blade has just been, and how long ago. */
  trail: (Point & { age: number })[]
  /** How far each of the crowd is into a throw. */
  throws: number[]
  /** The otter: where it stands, which way it faces, how high it has leapt. */
  x: number
  face: number
  leap: number
  /** How squashed the hot one is by its last cut. */
  hit: number
  lit: number[]
  pictures: { asks: HTMLCanvasElement[]; hot: HTMLCanvasElement[]; spam: HTMLCanvasElement }
  otter: HTMLCanvasElement
  crowd: HTMLCanvasElement[]
  names: string[]
  title: string
}

/** A picture drawn once, at twice its size to stay sharp, with a word under it. */
function pictureOf(parts: readonly Part[], w: number, h: number, word = '', y = 0) {
  const made = document.createElement('canvas')
  made.width = w * 2
  made.height = h * 2
  const ctx = made.getContext('2d')
  if (!ctx) return made
  ctx.setTransform(2, 0, 0, 2, w, h)
  for (const [px, py, pw, ph, fill] of parts) {
    ctx.fillStyle = fill
    ctx.fillRect(px, py, pw, ph)
  }
  ctx.font = `700 11px ${MONO}`
  ctx.textAlign = 'center'
  ctx.fillStyle = LINE
  if (word) ctx.fillText(word, 0, y, w - 32)
  return made
}

/** Every bubble. On phones the word is too small to read, so the mark takes its room. */
function pictures(names: string[], spamWord: string, phone: boolean) {
  const ask = (name: string, i: number) => {
    const parts = [...bubble(COLORS[i], 78, 52), ...markOf(i, phone ? 6 : 4, phone ? 0 : -7)]
    return pictureOf(parts, 92, 76, phone ? '' : name, 16)
  }
  const hot = (_: string, i: number) =>
    pictureOf([...bubble(COLORS[i], 136, 104), ...markOf(i, 12, -2)], 152, 128)
  const word = phone ? '' : spamWord
  return {
    ...{ asks: names.map(ask), hot: names.map(hot) },
    spam: pictureOf(spam(74, 54), 92, 76, word, 19),
  }
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still, phone, frame } = v
  const { ground } = FIELD
  const put = (picture: HTMLCanvasElement, size = 1) => {
    const [w, h] = [(picture.width / 2) * size, (picture.height / 2) * size]
    ctx.drawImage(picture, -w / 2, -h / 2, w, h)
  }
  const at = (x: number, y: number, turn: number, paint: () => void) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(turn)
    paint()
    ctx.restore()
  }

  if (frame.x + frame.w > BOARD.x + BOARD.w + 8) drawBoard(ctx, rect, v)
  CROWD.forEach((x, i) => {
    const picture = v.crowd[i % v.crowd.length]
    const up = still ? 0 : Math.sin(Math.min(1, v.throws[i]) * Math.PI) * 18
    const [w, h] = [picture.width * 3, picture.height * 3]
    ctx.drawImage(picture, x - w / 2, ground - h - up, w, h)
  })

  const size = phone ? 1.12 : 1
  for (const o of g.air) {
    if (o.wait > 0) continue
    at(o.x, o.y, still ? 0 : o.turn, () => {
      if (o.kind === 'ask') return put(v.pictures.asks[o.topic], size)
      if (o.kind === 'spam') {
        ctx.globalAlpha = still ? 0.35 : 0.25 + Math.sin(g.time * 14) * 0.15
        ctx.beginPath()
        ctx.arc(0, 0, 52, 0, Math.PI * 2)
        ctx.fillStyle = RED
        ctx.fill()
        ctx.globalAlpha = 1
        return put(v.pictures.spam, size)
      }
      put(v.pictures.hot[o.topic], 1 + v.hit * 0.16)
    })
    if (o.kind !== 'hot') continue
    rect(o.x - 47, o.y - 76, 94, 12, LINE)
    rect(o.x - 44, o.y - 73, 88 * (1 - o.cuts / HOT_CUTS), 6, GOLD)
  }
  for (const o of v.halves) {
    ctx.globalAlpha = Math.min(1, (1 - o.age) * 2)
    at(o.x, o.y, o.angle, () => {
      ctx.beginPath()
      ctx.rect(-110, o.side > 0 ? 0 : -110, 220, 110)
      ctx.clip()
      ctx.rotate(o.turn - o.angle)
      put(o.picture, size)
    })
  }
  ctx.globalAlpha = 1

  drawOtter(ctx, rect, v)
  drawBlade(ctx, v)
  const { group } = g
  if (group && group.n > 1)
    label(ctx, `×${group.n}`, group.x, group.y - 34, 20 + group.n * 3, COLORS[group.topic][1])
}

/** The otter under the blade, leaping as it cuts. */
function drawOtter(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const [w, h] = [v.otter.width * 3, v.otter.height * 3]
  ctx.save()
  ctx.translate(v.x, FIELD.ground - (v.still ? 0 : v.leap))
  ctx.scale(v.face, 1)
  ctx.drawImage(v.otter, -w / 2, -h, w, h)
  for (const part of NINJA) rect(...part)
  ctx.restore()
}

/** The blade's way through the air: thick where it is, thin where it was. */
function drawBlade(ctx: CanvasRenderingContext2D, v: Shown) {
  const { trail, g } = v
  if (trail.length < 2) return
  ctx.lineCap = 'round'
  const pass = (fill: string, wide: number) => {
    ctx.strokeStyle = fill
    for (let i = 1; i < trail.length; i++) {
      ctx.lineWidth = Math.max(0.5, wide * (1 - trail[i].age) * (i / trail.length))
      ctx.beginPath()
      ctx.moveTo(trail[i - 1].x, trail[i - 1].y)
      ctx.lineTo(trail[i].x, trail[i].y)
      ctx.stroke()
    }
  }
  pass(LINE, 17)
  pass(g.group ? COLORS[g.group.topic][0] : GOLD, 12)
  pass('#ffffff', 6)
}

/** Each topic's share of what's been cut so far, as the topics table shows it. */
function drawBoard(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { x, y, w, row } = BOARD
  const { counts, level } = v.g
  const most = Math.max(1, ...counts)
  const rows = Math.min(TOPICS, topicsAt(level))
  sign(rect, x, y, w, rows * row + 30)
  ctx.textAlign = 'left'
  ctx.font = `700 11px ${MONO}`
  ctx.fillStyle = '#b0aaa0'
  ctx.fillText(v.title, x + 10, y + 18, w - 20)
  for (let i = 0; i < rows; i++) {
    const top = y + 26 + i * row
    ctx.fillStyle = v.lit[i] > 0 ? '#ffffff' : COLORS[i][1]
    ctx.fillText(v.names[i], x + 10, top + 11, w - 20)
    rect(x + 10, top + 15, w - 20, 6, '#1d1d26')
    rect(
      x + 10,
      top + 15,
      ((w - 20) * counts[i]) / most,
      6,
      v.lit[i] > 0 ? '#ffffff' : COLORS[i][0]
    )
  }
  ctx.textAlign = 'center'
}

export default function TopicsGame({ locale, onExit }: { locale: Locale; onExit: () => void }) {
  const t = COPY[locale]
  const { topics: names, table: title } = SCENE[locale]
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      let phone = view.phone
      const v: Shown = Object.assign(view, {
        ...{ g, halves: [], trail: [], throws: CROWD.map(() => 1), lit: Array(TOPICS).fill(0) },
        ...{ x: 800, face: 1, leap: 0, hit: 0, names, title },
        pictures: pictures(names, t.spam, phone),
        otter: bake('otter'),
        crowd: [bake('pup'), bake('bot')],
      })
      /** Words that stay in the picture. */
      const say = (x: number, y: number, text: string, fill: string, size: number) => {
        const side = Math.min(200, text.length * size * (v.phone ? 0.42 : 0.33))
        const [low, high] = [v.frame.x + side, v.frame.x + v.frame.w - side]
        fx.pop(clamp(x, low, high), clamp(y, 40, 270), text, fill, size)
      }
      const split = (it: Flyer, angle: number) => {
        const { asks, hot, spam: bad } = v.pictures
        const picture =
          it.kind === 'spam' ? bad : it.kind === 'hot' ? hot[it.topic] : asks[it.topic]
        for (const side of [1, -1]) {
          const [vx, vy] = [-Math.sin(angle) * side * 95, Math.cos(angle) * side * 95]
          v.halves.push({
            ...{ picture, x: it.x, y: it.y, vx: vx + it.vx, vy: vy - 60, angle, side, age: 0 },
            ...{ turn: it.turn, spin: side * 2.4 },
          })
        }
      }
      const show = (e: Happened) => {
        if (e.type === 'throw') {
          const near = CROWD.reduce(
            (a, x, i) => (Math.abs(x - e.x) < Math.abs(CROWD[a] - e.x) ? i : a),
            0
          )
          v.throws[near] = 0
        } else if (e.type === 'cut') {
          const { it, angle, n } = e
          v.leap = Math.max(v.leap, 34)
          if (e.done) split(it, angle)
          if (it.kind === 'spam') {
            fx.burst(it.x, it.y, RED, 22, 420)
            say(it.x, it.y - 30, t.spamCut, RED, 24)
            return fx.thump(13, 0.12)
          }
          const [mid, light] = COLORS[it.topic]
          v.lit[it.topic] = 0.2
          fx.burst(it.x, it.y, mid, 9 + n, 330)
          fx.burst(it.x, it.y, light, 5, 220)
          if (it.kind === 'ask') return fx.thump(1.5 + n, 0.025)
          v.hit = 1
          fx.pop(it.x + (n % 2 ? 58 : -58), it.y - 40, fmt.usdSigned(e.amount), GOLD, 17)
          fx.thump(e.done ? 13 : 4, e.done ? 0.14 : 0.03)
          if (!e.done) return
          fx.burst(it.x, it.y, GOLD, 34, 560)
          fx.slow = 0.4
        } else if (e.type === 'found') {
          say(e.x, e.y - 26, `${names[e.topic]} ×${e.n}`, CREAM, 20 + e.n)
          say(e.x, e.y + 2, fmt.usdSigned(e.amount), GOLD, 20 + e.n * 2)
          fx.burst(e.x, e.y, GOLD, 8 + e.n * 3, 380)
          if (e.n > 4) fx.slow = 0.3
        } else if (e.type === 'missed') {
          say(e.x, 268, '✕', RED, 26)
          fx.thump(3)
        } else view.news(e.n, e.n === SPAM_FROM ? t.tipSpam : e.n === HOT_FROM ? t.tipHot : '')
      }
      const move = (dt: number) => {
        if (phone !== view.phone) {
          phone = view.phone
          v.pictures = pictures(names, t.spam, phone)
        }
        const last = v.trail.at(-1)
        if (g.blade && (g.blade.x !== last?.x || g.blade.y !== last?.y))
          v.trail.push({ ...g.blade, age: 0 })
        age(v.trail, (p) => (p.age += dt * 5.5))
        if (g.blade) {
          const by = g.blade.x - v.x
          if (Math.abs(by) > 6) v.face = Math.sign(by)
          v.x += by * Math.min(1, dt * 9)
        }
        v.leap = Math.max(0, v.leap - dt * 130)
        v.hit = Math.max(0, v.hit - dt * 7)
        v.throws = v.throws.map((n) => Math.min(1, n + dt * 3.2))
        v.lit = v.lit.map((n) => Math.max(0, n - dt))
        age(v.halves, (o) => {
          o.x += o.vx * dt
          o.y += o.vy * dt
          o.vy += 620 * dt
          o.turn += o.spin * dt
          o.age += dt * 1.25
        })
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.left, low: g.left <= MISSES * 0.3, times: g.group?.n }),
      }
    },
    [locale, t, names, title]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { setMoved, act, seen } = shell

  /** The arrow keys push the blade while they're held. */
  const push = useCallback(
    (held: Partial<Point>) => {
      const g = gameRef.current
      if (!g) return
      g.keys = { ...g.keys, ...held }
      if (g.saved) setMoved(true)
    },
    [gameRef, setMoved]
  )
  const steer = useCallback((x: number) => push({ x }), [push])
  const climb = useCallback((y: number) => push({ y }), [push])
  useSteering(seen, steer, act, onExit, climb)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const g = gameRef.current
    if (!g) return
    const to = at(e)
    const from = g.path.at(-1) ?? g.blade
    const fresh = e.type === 'pointerdown' && e.pointerType !== 'mouse'
    if (fresh || (from && Math.hypot(to.x - from.x, to.y - from.y) > JUMP)) g.blade = null
    g.path.push(to)
    // The hint stays until the first cut.
    if (g.saved) setMoved(true)
  }

  return (
    <GameShell
      name="topics"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.left}
        </span>
      }
      canvasClass="touch-none"
      onAim={aim}
      onExit={onExit}
    />
  )
}
