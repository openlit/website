import { clamp } from './game.ts'

/*
 * The rules of Pack It, the Datasets page's game. Examples from production
 * ride a belt over an open crate. Good ones go in the crate, wherever they
 * fit; a full row or column is packed and pays, and enough of them saves the
 * crate as the next version. Broken examples are left on the belt, which ends
 * in the bin. A good one that reaches the bin, or a broken one packed, costs a
 * life. Distances are the scene's units (y grows downwards), times seconds.
 */

export const COLS = 8
export const ROWS = 6
export const CELL = 30
export const CRATE = { x: 680, y: 102 }
/** The belt's top, where it starts, and where it drops things in the bin. */
export const BELT = { x0: 470, x1: 1064, y: 76 }
/** A cell of an example on the belt. */
export const SMALL = 17
const LIVES = 3
/** Broken ones come from this version on, and look like good ones but for the crack from the next. */
export const BROKEN_FROM = 2
export const SLY_FROM = 4
const LINE_PAYS = 20
const BIN_PAYS = 5

type Cell = readonly [col: number, row: number]
/** What examples look like, small ones first; bigger ones join as versions go by. */
const SHAPES: readonly (readonly Cell[])[] = [
  [[0, 0], [1, 0]],
  [[0, 0], [0, 1]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [0, 1], [0, 2]],
  [[0, 0], [1, 0], [0, 1]],
  [[0, 0], [1, 0], [1, 1]],
  [[0, 0], [0, 1], [1, 1]],
  [[1, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[0, 0], [1, 0], [2, 0], [1, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 2]],
  [[2, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 0], [1, 0], [1, 1], [2, 1]],
] // prettier-ignore
const PAINTS = 5

export type Piece = {
  id: number
  cells: readonly Cell[]
  /** Its size, in cells. */
  w: number
  h: number
  paint: number
  broken: boolean
  /** Its middle on the belt. */
  x: number
}

export type Game = {
  time: number
  over: boolean
  saved: number
  lives: number
  /** The version being packed, from 1. */
  version: number
  /** Rows and columns packed for it. */
  lines: number
  /** Packings in a row that filled a line. */
  streak: number
  /** The crate: each cell's paint, or -1. */
  crate: number[]
  belt: Piece[]
  held: { piece: Piece; x: number; y: number } | null
  /** Set to let go of what's held. */
  drop: boolean
  nextIn: number
  ids: number
}

export type Happened =
  | { type: 'packed'; piece: Piece; col: number; row: number }
  | { type: 'lines'; cells: number[]; paints: number[]; n: number; amount: number; streak: number }
  | { type: 'version'; n: number; amount: number; crate: number[] }
  | { type: 'binned'; piece: Piece }
  | { type: 'lost'; piece: Piece }
  | { type: 'spoiled'; x: number; y: number }
  | { type: 'back' }

/** Lines a version needs. */
export const linesFor = (version: number) => Math.min(9, 3 + version)
const speedAt = (version: number) => Math.min(84, 40 + version * 4)
const gapAt = (version: number) => Math.max(76, 122 - version * 4)

/** A new game, with a few on the belt already. */
export function newGame(random: () => number = Math.random): Game {
  const g: Game = {
    ...{ time: 0, over: false, saved: 0, lives: LIVES, version: 1, lines: 0, streak: 0 },
    crate: Array(COLS * ROWS).fill(-1),
    ...{ belt: [], held: null, drop: false, nextIn: gapAt(1), ids: 1 },
  }
  for (const x of [250, 130, 10]) g.belt.push({ ...makePiece(g, random), x: BELT.x0 + x })
  return g
}

/** Whether it fits with its corner at this cell. */
export const fits = (crate: number[], p: Piece, col: number, row: number) =>
  col >= 0 &&
  row >= 0 &&
  col + p.w <= COLS &&
  row + p.h <= ROWS &&
  p.cells.every(([c, r]) => crate[(row + r) * COLS + col + c] < 0)

/** The place nearest to where it's held that it fits, if one is near enough to be meant. */
export function placeFor({ crate, held }: Game) {
  if (!held) return null
  const { piece, x, y } = held
  const left = (x - CRATE.x) / CELL - piece.w / 2
  const top = (y - CRATE.y) / CELL - piece.h / 2
  let best: { col: number; row: number } | null = null
  let least = 1.35
  for (let row = 0; row <= ROWS - piece.h; row++)
    for (let col = 0; col <= COLS - piece.w; col++) {
      const far = Math.hypot(col - left, row - top)
      if (far < least && fits(crate, piece, col, row)) [best, least] = [{ col, row }, far]
    }
  return best
}

/** The cells of every row and column that would be full with these filled too. */
export function fullWith(crate: number[], more: number[] = []) {
  const on = (i: number) => crate[i] >= 0 || more.includes(i)
  const lines: number[][] = []
  for (let r = 0; r < ROWS; r++) lines.push(Array.from({ length: COLS }, (_, c) => r * COLS + c))
  for (let c = 0; c < COLS; c++) lines.push(Array.from({ length: ROWS }, (_, r) => r * COLS + c))
  return lines.filter((line) => line.every(on))
}

export const cellsAt = (p: Piece, col: number, row: number) =>
  p.cells.map(([c, r]) => (row + r) * COLS + col + c)

/** Picks up the example nearest this place on the belt, if one is close. */
export function grab(g: Game, x: number, y: number) {
  if (g.held || y > BELT.y + 22) return false
  let near: Piece | null = null
  for (const p of g.belt)
    if (Math.abs(p.x - x) < 52 && (!near || Math.abs(p.x - x) < Math.abs(near.x - x))) near = p
  if (!near) return false
  g.belt = g.belt.filter((p) => p !== near)
  g.held = { piece: near, x, y }
  return true
}

/** Picks this one up (or the one nearest the bin) and holds it over the middle of the crate, on its grid. */
export function choose(g: Game, id: number | null) {
  const p = g.belt.find((b) => b.id === id) ?? g.belt[0]
  if (!p || !grab(g, p.x, BELT.y) || !g.held) return
  const { w, h } = g.held.piece
  Object.assign(g.held, { x: CRATE.x + (3 + w / 2) * CELL, y: CRATE.y + (2 + h / 2) * CELL })
}

function makePiece(g: Game, random: () => number): Piece {
  const upTo = Math.min(SHAPES.length, 8 + g.version * 2)
  const pick = () => SHAPES[Math.floor(random() * upTo)]
  const p: Piece = {
    ...{ id: g.ids++, cells: pick(), w: 1, h: 1, x: BELT.x0 - 30 },
    paint: Math.floor(random() * PAINTS),
    broken: g.version >= BROKEN_FROM && random() < 0.24,
  }
  // Mostly something there's room for.
  for (let i = 0; i < 4; i++) {
    p.w = Math.max(...p.cells.map(([c]) => c)) + 1
    p.h = Math.max(...p.cells.map(([, r]) => r)) + 1
    const room = g.crate.some((_, at) => fits(g.crate, p, at % COLS, Math.floor(at / COLS)))
    if (room || i === 3) break
    p.cells = pick()
  }
  return p
}

function hurt(g: Game) {
  g.lives = Math.max(0, g.lives - 1)
  g.streak = 0
  if (g.lives <= 0) g.over = true
}

function pack(g: Game, out: Happened[]) {
  const at = placeFor(g)
  const { held } = g
  if (!held) return
  g.held = null
  if (!at) {
    held.piece.x = clamp(held.piece.x, BELT.x0, BELT.x1 - 40)
    g.belt.push(held.piece)
    out.push({ type: 'back' })
    return
  }
  const { piece } = held
  const cells = cellsAt(piece, at.col, at.row)
  if (piece.broken) {
    out.push({ type: 'spoiled', x: held.x, y: held.y })
    return hurt(g)
  }
  for (const i of cells) g.crate[i] = piece.paint
  out.push({ type: 'packed', piece, ...at })
  const full = fullWith(g.crate)
  if (!full.length) {
    g.streak = 0
    return
  }
  g.streak++
  const gone = [...new Set(full.flat())]
  const amount = LINE_PAYS * full.length * full.length * Math.min(5, g.streak)
  g.saved += amount
  g.lines += full.length
  const paints = gone.map((i) => g.crate[i])
  out.push({ type: 'lines', cells: gone, paints, n: full.length, amount, streak: g.streak })
  for (const i of gone) g.crate[i] = -1
  if (g.lines < linesFor(g.version)) return
  // Enough: the crate goes on the shelf as this version, and a fresh one comes.
  const bonus = 40 + g.version * 20
  g.saved += bonus
  out.push({ type: 'version', n: g.version, amount: bonus, crate: g.crate })
  g.crate = Array(COLS * ROWS).fill(-1)
  g.version++
  g.lines = 0
}

export function step(g: Game, dt: number, random: () => number = Math.random): Happened[] {
  const out: Happened[] = []
  if (g.over) return out
  g.time += dt
  const speed = speedAt(g.version)
  g.nextIn -= speed * dt
  if (g.nextIn <= 0) {
    g.belt.push(makePiece(g, random))
    g.nextIn = gapAt(g.version)
  }
  for (const p of g.belt) p.x += speed * dt
  for (const p of g.belt.filter((p) => p.x >= BELT.x1)) {
    if (p.broken) {
      g.saved += BIN_PAYS
      out.push({ type: 'binned', piece: p })
    } else {
      out.push({ type: 'lost', piece: p })
      hurt(g)
    }
  }
  g.belt = g.belt.filter((p) => p.x < BELT.x1)
  if (g.drop && !g.over) pack(g, out)
  g.drop = false
  return out
}
