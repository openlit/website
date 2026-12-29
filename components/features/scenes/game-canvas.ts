'use client'

import { useCallback, useEffect, useRef, type PointerEvent } from 'react'
import { prefersReducedMotion } from 'lib/motion'
import { age, type bestScore, write } from '@/components/home/game-kit'
import type { Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { STEP } from 'lib/game'
import { GAME, useGame } from './game-shell'
import { frameFor, type Frame } from './kit'
import { GOLD, LINE, NIGHT, ORANGE, RED } from './paint'

/*
 * The canvas under a feature page's game: its loop, its size, and the effects
 * every game uses (words that rise, bits that fly, a shake, a held moment). A
 * game gives its rules and says what to draw; game-shell.tsx has the score
 * and the buttons round it.
 */

export const MONO = 'ui-monospace, SFMono-Regular, Menlo, "PingFang SC", "Noto Sans SC", monospace'

export type Rect = (x: number, y: number, w: number, h: number, fill: string) => void
type Pop = { x: number; y: number; text: string; fill: string; size: number; age: number }
type Bit = { x: number; y: number; vx: number; vy: number; s: number; fill: string; age: number }

/** The effects on screen now. Under reduced motion only the words show, and they stay put. */
function effects(still: boolean) {
  const pops: Pop[] = []
  const bits: Bit[] = []
  return {
    shake: 0,
    /** Seconds the picture holds, so a hit lands. */
    freeze: 0,
    /** Seconds the game runs slowly. */
    slow: 0,
    /** Words that rise and fade. */
    pop(x: number, y: number, text: string, fill = GOLD, size = 18) {
      pops.push({ x, y, text, fill, size, age: 0 })
    },
    /** Squares flying out from a point, up more than down. */
    burst(x: number, y: number, fill: string, n: number, far: number) {
      if (still) return
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const f = far * (0.4 + Math.random() * 0.8)
        const s = 4 + Math.random() * 6
        bits.push({ x, y, vx: Math.cos(a) * f, vy: Math.sin(a) * f - far / 3, s, fill, age: 0 })
      }
    },
    /** Shakes the picture and holds it a moment. */
    thump(shake: number, freeze = 0) {
      if (still) return
      this.shake = Math.max(this.shake, shake)
      this.freeze = Math.max(this.freeze, freeze)
    },
    move(dt: number) {
      this.shake = Math.max(0, this.shake - dt * 30)
      age(pops, (p) => (p.age += dt))
      age(bits, (b) => {
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.vy += 650 * dt
        b.age += dt * 1.8
      })
    },
    draw(ctx: CanvasRenderingContext2D, phone: boolean) {
      for (const b of bits) {
        ctx.globalAlpha = 1 - b.age
        ctx.fillStyle = b.fill
        ctx.fillRect(b.x - b.s / 2, b.y - b.s / 2, b.s, b.s)
      }
      ctx.textAlign = 'center'
      for (const p of pops) {
        ctx.globalAlpha = Math.min(1, (1 - p.age) * 2)
        const y = p.y - (still ? 0 : p.age * 44)
        label(ctx, p.text, p.x, y, p.size * (phone ? 1.3 : 1), p.fill)
      }
      ctx.globalAlpha = 1
    },
  }
}

/** Words with a dark edge, readable over anything. */
export function label(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  fill: string
) {
  ctx.font = `700 ${size}px ${MONO}`
  ctx.lineWidth = Math.max(4, size / 3.5)
  ctx.lineJoin = 'round'
  ctx.strokeStyle = LINE
  ctx.strokeText(text, x, y)
  ctx.fillStyle = fill
  ctx.fillText(text, x, y)
}

/** A sign: a dark face with an orange edge. */
export function sign(rect: Rect, x: number, y: number, w: number, h: number, edge = ORANGE) {
  rect(x - 6, y - 6, w + 12, h + 12, LINE)
  rect(x - 3, y - 3, w + 6, h + 6, edge)
  rect(x, y, w, h, NIGHT)
}

/** What a game draws with: its frame, and what kind of screen it's on. */
export type View = {
  frame: Frame
  phone: boolean
  still: boolean
  fx: ReturnType<typeof effects>
  /** Says something under the picture for a moment: a wave by its number, or words. */
  news: (wave: number, tip?: string) => void
}

type Rules<G, E> = {
  newGame: () => G
  step: (g: G, dt: number) => E[]
  /** Which wave it got to. */
  wave: (g: G) => number
}

/** One run of a game on screen, made afresh when it starts, stops or carries on. */
type Picture<E> = {
  /** Answers what the rules say happened. */
  show: (e: E) => void
  /** Moves what's only for show. */
  move?: (dt: number) => void
  draw: (ctx: CanvasRenderingContext2D, rect: Rect) => void
  /** The number at the start of the top row, red if `low`; and the multiplier, from 2. */
  read?: () => { count?: number; low?: boolean; times?: number }
}

/**
 * Runs a game on the shell's canvas. `rules` and `begin` must keep their
 * identity: a constant, and a useCallback. `at` turns a pointer into a place
 * in the scene.
 */
export function useGameCanvas<G extends { over: boolean; saved: number }, E>(
  store: ReturnType<typeof bestScore>,
  locale: Locale,
  rules: Rules<G, E>,
  begin: (g: G, view: View) => Picture<E>
) {
  const gameRef = useRef<G>(null)
  const frame = useRef<Frame>(frameFor(1160, 400))
  const restart = useCallback(() => {
    gameRef.current = rules.newGame()
  }, [rules])
  const shell = useGame(store, restart)
  const { canvas, savedEl, multEl, countEl, newsEl, waveEl, tipEl, phase, finish } = shell

  // The loop, while running. A change of size redraws a paused game too.
  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    const parent = el?.parentElement
    if (!el || !ctx || !parent) return
    const g = (gameRef.current ??= rules.newGame())
    const fmt = numbers(locale)
    const still = prefersReducedMotion()
    const fx = effects(still)
    let told = 0
    let raf = 0
    let last = 0
    let owed = 0
    const view: View = {
      ...{ frame: frame.current, phone: false, still, fx },
      news(wave, tip = '') {
        told = tip ? 3.6 : 1.8
        write(waveEl.current, `${GAME[locale].wave} ${fmt.int(wave)}`)
        write(tipEl.current, tip)
      },
    }
    const picture = begin(g, view)
    const rect: Rect = (x, y, w, h, fill) => {
      ctx.fillStyle = fill
      ctx.fillRect(x, y, w, h)
    }

    const paint = () => {
      const f = view.frame
      const s = el.width / f.w
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, el.width, el.height)
      const dx = Math.sin(last * 0.09) * fx.shake
      const dy = Math.cos(last * 0.07) * fx.shake
      ctx.setTransform(s, 0, 0, s, (dx - f.x) * s, (dy - f.y) * s)
      ctx.imageSmoothingEnabled = false
      ctx.textAlign = 'center'
      ctx.globalAlpha = 1
      picture.draw(ctx, rect)
      fx.draw(ctx, view.phone)
      const { count, low, times = 0 } = picture.read?.() ?? {}
      write(savedEl.current, fmt.usd(g.saved))
      write(multEl.current, times > 1 ? `×${times}` : '')
      if (countEl.current && count !== undefined) {
        write(countEl.current, fmt.int(count))
        countEl.current.style.color = low ? RED : ''
      }
      if (newsEl.current) newsEl.current.style.opacity = told > 0 ? '1' : '0'
    }
    const tick = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      if (fx.freeze > 0) fx.freeze -= dt
      else owed += fx.slow > 0 ? dt * 0.35 : dt
      fx.slow = Math.max(0, fx.slow - dt)
      while (owed >= STEP) {
        owed -= STEP
        for (const e of rules.step(g, STEP)) picture.show(e)
      }
      told = Math.max(0, told - dt)
      fx.move(dt)
      picture.move?.(dt)
      paint()
      if (g.over) return finish(g.saved, rules.wave(g))
      raf = requestAnimationFrame(tick)
    }

    const size = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      if (!width || !height) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      view.phone = width < 640
      view.frame = frame.current = frameFor(width, height)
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
  }, [canvas, savedEl, multEl, countEl, newsEl, waveEl, tipEl, finish, phase, locale, rules, begin])

  const at = useCallback((e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const { x, y, w, h } = frame.current
    return {
      x: x + ((e.clientX - box.left) / box.width) * w,
      y: y + ((e.clientY - box.top) / box.height) * h,
    }
  }, [])
  return { shell, gameRef, at }
}
