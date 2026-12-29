import { T, textWidth } from './kit'

/*
 * The panels the assistant builds with, as the AI Assistant scene (SVG) and
 * its game (canvas) both draw them: a dark slab with a coloured top, a small
 * picture of what it is, and its name.
 */

export type Kind = 'dashboard' | 'budget' | 'evaluation' | 'alert' | 'dataset' | 'experiment'

type Bit = readonly [x: number, y: number, w: number, h: number, fill: string]

const INK = '#f6f2ea'
const GREY = '#8d93a3'
export const SLAB = { line: '#120c08', body: '#23232e', foot: '#14141b' }
export const GOLD = '#ffd166'

/** A panel's size, and the roof of the hut they stack up from. */
export const PANEL = { w: 180, h: 34 }
export const ROOF = 260

/** Each kind's colour, and its picture in a box 24 by 20. */
export const PANEL_ART: Record<Kind, { top: string; bits: readonly Bit[] }> = {
  dashboard: {
    top: '#7c8cff',
    bits: [
      [0, 12, 5, 8, '#7c8cff'],
      [6, 7, 5, 13, '#7c8cff'],
      [12, 1, 5, 19, '#fa7904'],
      [18, 9, 5, 11, '#7c8cff'],
    ],
  },
  budget: {
    top: '#ffd166',
    bits: [
      [3, 1, 14, 18, '#b7791f'],
      [1, 3, 18, 14, '#b7791f'],
      [3, 3, 14, 14, '#ffd166'],
      [8, 6, 4, 8, '#b7791f'],
    ],
  },
  evaluation: {
    top: '#c6f24e',
    bits: [
      [1, 9, 4, 4, '#c6f24e'],
      [5, 13, 4, 4, '#c6f24e'],
      [9, 9, 4, 4, '#c6f24e'],
      [13, 5, 4, 4, '#c6f24e'],
      [17, 1, 4, 4, '#c6f24e'],
    ],
  },
  alert: {
    top: '#ff8a4c',
    bits: [
      [9, 0, 4, 3, '#ff8a4c'],
      [5, 3, 12, 9, '#ff8a4c'],
      [2, 12, 18, 4, '#ff8a4c'],
      [9, 17, 4, 3, INK],
    ],
  },
  dataset: {
    top: '#3fbf8f',
    bits: [
      [1, 1, 20, 5, '#3fbf8f'],
      [1, 8, 20, 5, '#3fbf8f'],
      [1, 15, 20, 5, '#3fbf8f'],
      [3, 3, 3, 1, INK],
      [3, 10, 3, 1, INK],
      [3, 17, 3, 1, INK],
    ],
  },
  experiment: {
    top: '#8fb8cf',
    bits: [
      [7, 0, 8, 3, GREY],
      [9, 3, 4, 5, GREY],
      [6, 8, 10, 4, '#8fb8cf'],
      [4, 12, 14, 4, '#c6f24e'],
      [2, 16, 18, 4, '#c6f24e'],
    ],
  },
}

export const ART_W = 24

/** A panel in a scene, its top left corner at (0, 0). */
export function SlabG({ kind, name }: { kind: Kind; name: string }) {
  const { w, h } = PANEL
  const { top, bits } = PANEL_ART[kind]
  // Long names shrink to fit; none is cut.
  const room = w - ART_W - 34
  const size = Math.min(15, (15 * room) / textWidth(name, 15))
  return (
    <g shapeRendering="crispEdges">
      <rect width={w} height={h} fill={SLAB.line} />
      <rect x={2} y={2} width={w - 4} height={h - 4} fill={SLAB.body} />
      <rect x={2} y={2} width={w - 4} height={5} fill={top} />
      <rect x={2} y={h - 5} width={w - 4} height={3} fill={SLAB.foot} />
      <g transform="translate(12 10)">
        {bits.map(([x, y, bw, bh, fill], i) => (
          <rect key={i} x={x} y={y} width={bw} height={bh} fill={fill} />
        ))}
      </g>
      <T x={(w + ART_W + 12) / 2} y={h / 2 + 7} size={size} anchor="middle" weight={700}>
        {name}
      </T>
    </g>
  )
}
