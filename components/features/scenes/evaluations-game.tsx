'use client'

import { useCallback, useRef, type PointerEvent } from 'react'
import { age, bake, bestScore, useSteering } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/evaluations-game'
import { clamp } from 'lib/game'
import {
  newGame,
  step,
  timesAt,
  type Answer,
  type Game,
  type Happened,
  type Rule,
} from 'lib/evaluations-game'
import { badge, BOARD, CARD, cardOf, COURT, FAIL, mark, PASS, WAYS, wig } from './court'
import { MONO, sign, useGameCanvas, type Rect, type View } from './game-canvas'
import { GameShell } from './game-shell'
import { CREAM, GOLD, GREEN, LINE, ORANGE, RED, STEEL, type Part } from './paint'

/*
 * You Be the Judge, the Evaluations page's game: click the courthouse and call
 * each answer by the rules on its board. The right arrow, a click on the right
 * or a swipe right passes it; left fails it. Escape leaves.
 *
 * Loaded only when someone heads for the courthouse, so the page pays nothing
 * for it. The rules are in lib/evaluations-game.ts; this draws them on a
 * canvas over the scene's own sky and ground. game-shell.tsx has the score and
 * the buttons.
 */

const COPY = words('evaluations-game', en)
const BEST = bestScore('openlit:evaluations-best-saved')
const RULES = { newGame, step, wave: (g: Game) => g.level }

/** How far a card has to be dragged to count as a swipe. */
const SWIPE = 46
/** The parts of a called answer's way out: the stamp comes down, holds, and it goes. */
const STAMP = { down: 0.06, hold: 0.14, gone: 0.42 }

/** An answer on its way out, stamped. */
type Gone = { card: HTMLCanvasElement; call: number; right: boolean; from: number; age: number }
type Shown = View & {
  g: Game
  gone: Gone[]
  /** How far the card is dragged. */
  drag: { x: number }
  /** How lit each side still is, how high the otter still hops, how fresh the rules are. */
  lit: [fail: number, pass: number]
  hop: number
  fresh: number
  otter: HTMLCanvasElement
  pup: HTMLCanvasElement
  t: Record<Rule, string>
}

/** Each kind of card's picture, drawn once, at twice its size to stay sharp. */
const pictures = new Map<string, HTMLCanvasElement>()
function picture(a: Answer) {
  const key = [a.asked, a.about, a.polite, a.source, a.coins].join()
  let made = pictures.get(key)
  if (made) return made
  made = document.createElement('canvas')
  made.width = (CARD.w + 6) * 2
  made.height = (CARD.h + 6) * 2
  const ctx = made.getContext('2d')
  ctx?.setTransform(2, 0, 0, 2, made.width / 2, made.height / 2)
  for (const [x, y, w, h, fill] of cardOf(a)) {
    if (!ctx) break
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }
  pictures.set(key, made)
  return made
}

function draw(ctx: CanvasRenderingContext2D, rect: Rect, v: Shown) {
  const { g, still } = v
  const all = (squares: readonly Part[]) => {
    for (const s of squares) rect(...s)
  }
  /** Something about a point, turned and scaled. */
  const on = (x: number, y: number, turn: number, size: number, paint: () => void) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(turn)
    ctx.scale(size, size)
    paint()
    ctx.restore()
  }
  const card = (of: HTMLCanvasElement) => {
    const [w, h] = [of.width / 2, of.height / 2]
    ctx.drawImage(of, -w / 2, -h / 2, w, h)
  }

  all(COURT)
  drawWays(ctx, rect, v, all)
  drawBoard(ctx, rect, v, all)
  const lift = still ? 0 : Math.sin(clamp(v.hop, 0, 1) * Math.PI) * 14
  drawJudge(ctx, rect, v.otter, BOARD.y - 9 - lift)

  // The answer to call, popping up as the last one leaves.
  const ready = 1 - clamp(g.turn / 0.17, 0, 1)
  if (ready > 0) {
    const x = CARD.x + v.drag.x
    on(x, CARD.y, still ? 0 : v.drag.x / 900, still ? 1 : 0.7 + ready * 0.3, () => {
      ctx.globalAlpha = ready
      card(picture(g.answer))
      ctx.globalAlpha = 1
      const lean = clamp(Math.abs(v.drag.x) / SWIPE, 0, 1)
      if (lean < 0.3) return
      ctx.globalAlpha = lean
      const pass = v.drag.x > 0
      for (const [a, b, w, h, f] of mark(pass, 11, pass ? '#1f9d63' : RED)) rect(a, b, w, h, f)
      ctx.globalAlpha = 1
    })
    // How long is left to call it.
    const left = clamp(g.left / g.given, 0, 1)
    const [w, y] = [CARD.w, CARD.y - CARD.h / 2 - 13]
    rect(CARD.x - w / 2 - 3, y - 3, w + 6, 13, LINE)
    const flash = left < 0.35 && (still || Math.floor(g.time * 9) % 2)
    rect(CARD.x - w / 2, y, w * left, 7, left < 0.35 ? (flash ? CREAM : RED) : GREEN)
  }

  for (const e of v.gone) {
    const pass = e.call > 0
    const fly = clamp((e.age - STAMP.hold) / (STAMP.gone - STAMP.hold), 0, 1)
    const to = pass ? PASS : FAIL
    const from = CARD.x + e.from
    const x = from + (to.x - from) * fly * fly
    const y = CARD.y + (246 - CARD.y) * fly - (still ? 0 : Math.sin(fly * Math.PI) * 50)
    ctx.globalAlpha = still && fly > 0 ? 0 : 1
    on(x, y, still ? 0 : fly * (pass ? 0.5 : -0.5), 1 - fly * 0.72, () => {
      card(e.card)
      if (e.age < STAMP.down || !e.call) return
      ctx.rotate(-0.14)
      for (const [a, b, w, h, f] of mark(pass, 13, pass ? '#1f9d63' : RED)) rect(a, b, w, h, f)
    })
    ctx.globalAlpha = 1
    if (!e.call || e.age > STAMP.hold) continue
    // The stamp's head: down hard, up slower.
    const down = e.age < STAMP.down ? e.age / STAMP.down : 1 - (e.age - STAMP.down) / 0.08
    const at = BOARD.y + BOARD.h + 6 + clamp(down, 0, 1) * 66
    rect(from - 9, BOARD.y + BOARD.h, 18, at - BOARD.y - BOARD.h, LINE)
    rect(from - 6, BOARD.y + BOARD.h, 12, at - BOARD.y - BOARD.h, STEEL)
    rect(from - 55, at - 3, 110, 28, LINE)
    rect(from - 52, at, 104, 22, ORANGE)
    rect(from - 52, at + 15, 104, 7, pass ? GREEN : RED)
  }
}

/** The otter up on the board, in a judge's wig. */
function drawJudge(ctx: CanvasRenderingContext2D, rect: Rect, of: HTMLCanvasElement, foot: number) {
  const [w, h] = [of.width * 3, of.height * 3]
  ctx.drawImage(of, CARD.x - w / 2, foot - h, w, h)
  for (const s of wig(CARD.x, foot - h)) rect(...s)
}
/** The shredder and the way to people, each lit when it's used. */
function drawWays(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  v: Shown,
  all: (squares: readonly Part[]) => void
) {
  all(WAYS)
  for (const [i, at] of [FAIL, PASS].entries()) {
    const pull = clamp((i ? v.drag.x : -v.drag.x) / SWIPE, 0, 1)
    ctx.globalAlpha = Math.max(v.lit[i], pull) * 0.45
    if (ctx.globalAlpha > 0) rect(at.x - 38, at.y - 38, 76, 76, '#ffffff')
    ctx.globalAlpha = 1
  }
  const [w, h] = [v.pup.width * 4, v.pup.height * 4]
  const hop = v.still ? 0 : Math.sin(v.lit[1] * Math.PI) * 16
  for (const d of [-26, 26]) ctx.drawImage(v.pup, PASS.x + d - w / 2, 300 - h - hop, w, h)
}

/** The rules, side by side, each with its picture. */
function drawBoard(
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  v: Shown,
  all: (squares: readonly Part[]) => void
) {
  const { g, phone, still } = v
  const { x, y, w, h } = BOARD
  const flash = v.fresh > 0 && (still || Math.floor(v.fresh * 10) % 2 > 0)
  sign(rect, x, y, w, h, flash ? CREAM : ORANGE)
  const n = g.rules.length
  const size = phone ? (n > 2 ? 20 : 25) : n > 2 ? 16 : 20
  ctx.font = `700 ${size}px ${MONO}`
  const col = w / n
  g.rules.forEach((r, i) => {
    const word = v.t[r]
    const most = col - 62
    const wide = Math.min(most, ctx.measureText(word).width)
    const start = x + col * (i + 0.5) - (wide + 46) / 2
    all(badge(r, start + 18, y + h / 2))
    ctx.textAlign = 'left'
    ctx.fillStyle = flash ? GOLD : CREAM
    ctx.fillText(word, start + 46, y + h / 2 + size * 0.36, most)
    if (i) rect(x + col * i - 1, y + 12, 2, h - 24, '#3a3a46')
  })
  ctx.textAlign = 'center'
}

export default function EvaluationsGame({
  locale,
  onExit,
}: {
  locale: Locale
  onExit: () => void
}) {
  const t = COPY[locale]
  // The drag under way: where it began, and how far it is now.
  const pointerRef = useRef(0)
  const dragRef = useRef<{ from: number | null; x: number }>({ from: null, x: 0 })
  const begin = useCallback(
    (g: Game, view: View) => {
      const { fx } = view
      const fmt = numbers(locale)
      dragRef.current = { from: null, x: 0 }
      const v: Shown = Object.assign(view, {
        ...{ g, gone: [], lit: [0, 0] as [number, number], hop: 0, fresh: 0, t },
        ...{ drag: dragRef.current, otter: bake('otter'), pup: bake('pup') },
      })
      const show = (e: Happened) => {
        if (e.type === 'level') {
          v.fresh = 1
          view.news(e.n, e.fresh ? t.tips[e.fresh] : '')
          fx.pop(CARD.x, BOARD.y + BOARD.h + 34, t.newRules, GOLD, 24)
          return
        }
        const { call, right, broke } = e
        const from = v.drag.x
        v.drag.x = 0
        dragRef.current.from = null
        v.gone.push({ card: picture(e.answer), call, right, from, age: 0 })
        const to = call > 0 ? PASS : FAIL
        if (call) v.lit[call > 0 ? 1 : 0] = 1
        if (right) {
          v.hop = 1
          const times = timesAt(g.streak)
          const text = fmt.usdSigned(e.amount)
          // In turn above and below, so quick ones don't cover each other.
          fx.pop(
            to.x,
            to.y - (g.streak % 2 ? 78 : 50),
            times > 1 ? `${text} ×${times}` : text,
            GOLD,
            17 + times * 3
          )
          fx.burst(CARD.x, CARD.y, call > 0 ? GREEN : CREAM, 5 + times * 2, 260)
          if (call < 0) fx.burst(FAIL.x, 292, CREAM, 8, 130)
          fx.thump(2 + times)
          return
        }
        // Say why: the rule it broke, or that nothing was wrong with it.
        const why = !call ? t.late : broke ? t.not[broke] : t.wasFine
        // Beside the next answer, never over it.
        fx.pop(call > 0 ? 1010 : 590, FAIL.y - 50, why, RED, 20)
        fx.burst(CARD.x, CARD.y, RED, 14, 300)
        fx.thump(10, 0.08)
      }
      const move = (dt: number) => {
        const d = dragRef.current
        if (d.from === null) d.x *= Math.max(0, 1 - dt * 14)
        v.lit = [Math.max(0, v.lit[0] - dt * 3.5), Math.max(0, v.lit[1] - dt * 3.5)]
        v.hop = Math.max(0, v.hop - dt * 4.5)
        v.fresh = Math.max(0, v.fresh - dt)
        age(v.gone, (e) => (e.age += e.age > STAMP.gone ? 1 : dt))
      }
      return {
        ...{ show, move },
        draw: (ctx: CanvasRenderingContext2D, rect: Rect) => draw(ctx, rect, v),
        read: () => ({ count: g.quality, low: g.quality < 40, times: timesAt(g.streak) }),
      }
    },
    [locale, t]
  )
  const { shell, gameRef, at } = useGameCanvas(BEST, locale, RULES, begin)
  const { phase, setMoved, act, seen } = shell

  const call = useCallback(
    (dir: number) => {
      const g = gameRef.current
      if (!g || !dir || phase !== 'run') return
      g.call = dir
      setMoved(true)
    },
    [gameRef, phase, setMoved]
  )
  useSteering(seen, call, act, onExit)

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current
    const { x } = at(e)
    // Not on the press that starts it again.
    if (e.type === 'pointerdown') d.from = phase === 'run' ? x : null
    else if (d.from !== null) d.x = clamp(x - d.from, -140, 140)
    else return
    pointerRef.current = x
  }
  const release = () => {
    const d = dragRef.current
    if (d.from === null) return
    d.from = null
    if (Math.abs(d.x) > SWIPE) call(Math.sign(d.x))
    // Hardly moved: a tap, on one side or the other.
    else if (Math.abs(d.x) < 10) call(pointerRef.current < CARD.x ? -1 : 1)
  }

  return (
    <GameShell
      name="evaluations"
      game={shell}
      locale={locale}
      t={t}
      count={
        <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
          {t.quality}
        </span>
      }
      canvasClass="touch-none cursor-pointer"
      onAim={aim}
      onRelease={release}
      onExit={onExit}
    />
  )
}
