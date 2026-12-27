'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { PALETTE, SPRITES, type SpriteName } from './pixel-critters'

/** What the hero games share: the river's, Budget Defender's, Wrecking Bot's and Ghost Hunt's common parts. */

/** A grid of colour keys drawn once at one canvas pixel per cell; drawing it is then one drawImage. */
export function bakeGrid(grid: readonly string[], colors: Record<string, string>) {
  const c = document.createElement('canvas')
  c.width = grid[0].length
  c.height = grid.length
  const ctx = c.getContext('2d')
  grid.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (!ctx || !colors[ch]) return
      ctx.fillStyle = colors[ch]
      ctx.fillRect(x, y, 1, 1)
    })
  )
  return c
}
export const bake = (name: SpriteName) => bakeGrid(SPRITES[name], PALETTE)

/** Writes a readout only when it changes. */
export function write(at: HTMLElement | null, text: string) {
  if (at && at.textContent !== text) at.textContent = text
}

/** One of the theme's colours now, for a canvas. */
const readColor = (name: `--${string}`) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()
/** The page's text colour, for words on a canvas. */
export const readInk = () => readColor('--shell-foreground')

/** Moves each item on and drops the finished ones, in place: no new lists each frame. */
export function age<T extends { age: number }>(items: T[], move: (item: T) => void) {
  let kept = 0
  for (const item of items) {
    move(item)
    if (item.age < 1) items[kept++] = item
  }
  items.length = kept
}

/** A game's best score, kept in the browser. */
export function bestScore(key: string) {
  return {
    read() {
      try {
        return Number(window.localStorage.getItem(key)) || 0
      } catch {
        return 0
      }
    },
    save(n: number) {
      try {
        window.localStorage.setItem(key, String(n))
      } catch {
        // Storage is off: the best lasts as long as the game is open.
      }
    },
  }
}

/** The keyboard is a field's, a dialog's or another control's: the game leaves it alone. */
export const keysElsewhere = (e: KeyboardEvent) =>
  e.target instanceof Element &&
  !!e.target.closest('input, textarea, select, button, a, [role="dialog"], [role="menu"]')

/** Calls `pause` when the game is off screen or its tab is left; gives whether it's on screen. */
export function useAway(box: RefObject<HTMLElement | null>, pause: () => void) {
  const seen = useRef(true)
  useEffect(() => {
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
  }, [box, pause])
  return seen
}

const GO_LEFT = new Set(['ArrowLeft', 'KeyA'])
const GO_RIGHT = new Set(['ArrowRight', 'KeyD'])
const GO_UP = new Set(['ArrowUp', 'KeyW'])
const GO_DOWN = new Set(['ArrowDown', 'KeyS'])
const STEERS = [GO_LEFT, GO_RIGHT, GO_UP, GO_DOWN]
const START = new Set(['Space', 'Enter'])

/**
 * A game steered by two keys: `steer` gets -1, 0 or 1 from the arrows or A and
 * D, and whether each side is held; Space or Enter calls `act`, Escape
 * `onExit`. Only while it's on screen. With `climb`, the up and down arrows (W
 * and S) give it -1, 0 or 1 too, down being 1.
 */
export function useSteering(
  seen: RefObject<boolean>,
  steer: (dir: number, left: boolean, right: boolean) => void,
  act: () => void,
  onExit: () => void,
  climb?: (dir: number) => void
) {
  useEffect(() => {
    const held = new Set<string>()
    const on = (keys: Set<string>) => ([...keys].some((k) => held.has(k)) ? 1 : 0)
    const update = () => {
      const [left, right] = [on(GO_LEFT), on(GO_RIGHT)]
      steer(right - left, left > 0, right > 0)
      climb?.(on(GO_DOWN) - on(GO_UP))
    }
    const down = (e: KeyboardEvent) => {
      if (!seen.current || keysElsewhere(e)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') return onExit()
      if (START.has(e.code)) {
        e.preventDefault()
        if (!e.repeat) act()
      } else if (STEERS.slice(0, climb ? 4 : 2).some((keys) => keys.has(e.code))) {
        e.preventDefault()
        if (e.repeat) return
        held.add(e.code)
        update()
      }
    }
    const up = (e: KeyboardEvent) => {
      if (held.delete(e.code)) update()
    }
    const lost = () => {
      held.clear()
      update()
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', lost)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', lost)
    }
  }, [seen, steer, act, onExit, climb])
}

const ARROWS: Record<string, readonly [number, number]> = {
  ...{ ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] },
  ...{ ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] },
}

/**
 * A game moved a place at a time: `move` gets a step from the arrows or WASD,
 * again and again while one is held; Space or Enter calls `act`, Escape
 * `onExit`. Only while it's on screen.
 */
export function useArrows(
  seen: RefObject<boolean>,
  move: (dx: number, dy: number) => void,
  act: () => void,
  onExit: () => void
) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (!seen.current || keysElsewhere(e)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') return onExit()
      const by = ARROWS[e.code]
      if (!by && !START.has(e.code)) return
      e.preventDefault()
      if (by) move(...by)
      else if (!e.repeat) act()
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [seen, move, act, onExit])
}
