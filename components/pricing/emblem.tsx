import type React from 'react'
import type { Plan } from '@/data/pricing'

/*
 * Each plan's pixel badge: a home server, a sprout, a gem, a star and a
 * castle, one level each. Grids of palette keys, as the critters are.
 */

const PAL: Record<string, string> = {
  k: '#120c08',
  g: '#3a3a46',
  s: '#8a8f9c',
  l: '#c6f24e',
  d: '#6f8f1f',
  o: '#fa7904',
  O: '#ff9d2e',
  r: '#c0471c',
  b: '#7c8cff',
  B: '#b6c7ff',
  y: '#ffd166',
  Y: '#b7791f',
  w: '#f6f2ea',
}

const GRIDS: Record<Plan['id'], string[]> = {
  self: [
    'kkkkkkkkkkkk',
    'kggggggggggk',
    'kgllgssssggk',
    'kggggggggggk',
    'kkkkkkkkkkkk',
    'kggggggggggk',
    'kgoogssssggk',
    'kggggggggggk',
    'kkkkkkkkkkkk',
    'kggggggggggk',
    'kgllgssssggk',
    'kkkkkkkkkkkk',
  ],
  free: [
    '............',
    '.......kkk..',
    '..kkk.kllk..',
    '.kllkkllldk.',
    '.kldllklldk.',
    '..kddlkldk..',
    '...kkdkkk...',
    '.....dk.....',
    '....kdk.....',
    '..kkkkkkkk..',
    '..kYYYYYYk..',
    '...kYYYYk...',
  ],
  pro: [
    '............',
    '...kkkkkk...',
    '..kOOwOOok..',
    '.kOwOOOoook.',
    'kkkkkkkkkkkk',
    'kOOoooooorrk',
    '.kOoooooork.',
    '..kooooork..',
    '...koooork..',
    '....koork...',
    '.....kok....',
    '......k.....',
  ],
  max: [
    '.....kk.....',
    '.....kBk....',
    '....kBBk....',
    'kkkkkBbbkkkk',
    'kBBBBbbbbbbk',
    '.kBbbbbbbbk.',
    '..kbbbbbbk..',
    '..kbbbbbbk..',
    '.kbbbkkbbbk.',
    '.kbbk..kbbk.',
    'kbbk....kbbk',
    'kkk......kkk',
  ],
  enterprise: [
    'k.k.....k.k.',
    'kyk.k.k.kyk.',
    'kykkkkkkkyk.',
    'kyyyyyyyyyk.',
    'kyYyyyyyYyk.',
    'kyyyykyyyyk.',
    'kyyykkkyyyk.',
    'kyyykkkyyyk.',
    'kYYYkkkYYYk.',
    'kkkkkkkkkkk.',
    '............',
    '............',
  ],
  'self-enterprise': [],
}
GRIDS['self-enterprise'] = GRIDS.enterprise

export function Emblem({ id, className = 'size-10' }: { id: Plan['id']; className?: string }) {
  return <PixelArt rows={GRIDS[id]} className={className} />
}

/** Any grid of palette keys (see PAL) as crisp pixels. */
export function PixelArt({ rows, className }: { rows: string[]; className?: string }) {
  const w = rows[0].length
  return (
    <svg
      viewBox={`0 0 ${w} ${rows.length}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={className}
    >
      {rows.flatMap((r, y) => {
        const out: React.ReactElement[] = []
        let x = 0
        while (x < r.length) {
          const c = r[x]
          let e = x + 1
          while (e < r.length && r[e] === c) e++
          if (PAL[c])
            out.push(
              <rect key={`${x}-${y}`} x={x} y={y} width={e - x} height={1.02} fill={PAL[c]} />
            )
          x = e
        }
        return out
      })}
    </svg>
  )
}
