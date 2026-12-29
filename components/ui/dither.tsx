import type { ReactNode } from 'react'

/*
 * Dithered pixel drawings, the site's icon style (the "For every team"
 * cells, the home page's pillars). Three dither shades share one set of
 * patterns: render <DitherDefs /> once per page, outside every Block (a Block off
 * screen isn't rendered, and neither are patterns inside it), then fill shapes
 * with D1 (dense), D2 (half) or D3 (light).
 */

/** The drawings' ink: currentColor, set by .px-art to dark grey in light and bone in dark. */
export const INK = 'currentColor'

// Shades by dither: dense, half, light.
export function DitherDefs() {
  return (
    <svg aria-hidden="true" className="px-art absolute size-0">
      <defs>
        <pattern id="tm-d1" width="2" height="2" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill={INK} />
          <rect x="1" width="1" height="1" fill={INK} />
          <rect y="1" width="1" height="1" fill={INK} />
        </pattern>
        <pattern id="tm-d2" width="2" height="2" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill={INK} />
          <rect x="1" y="1" width="1" height="1" fill={INK} />
        </pattern>
        <pattern id="tm-d3" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1" height="1" fill={INK} />
        </pattern>
      </defs>
    </svg>
  )
}

export const D1 = 'url(#tm-d1)'
export const D2 = 'url(#tm-d2)'
export const D3 = 'url(#tm-d3)'

/** An isometric box: top at (x, y), `w` wide, `h` tall. */
export function Cube({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const q = w / 2
  const r = w / 4
  return (
    <g>
      <path d={`M${x} ${y} L${x + q} ${y + r} L${x} ${y + 2 * r} L${x - q} ${y + r}Z`} fill={D2} />
      <path
        d={`M${x - q} ${y + r} L${x} ${y + 2 * r} V${y + 2 * r + h} L${x - q} ${y + r + h}Z`}
        fill={D1}
      />
      <path
        d={`M${x} ${y + 2 * r} L${x + q} ${y + r} V${y + r + h} L${x} ${y + 2 * r + h}Z`}
        fill={D3}
      />
    </g>
  )
}

export function DitherIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 140 80"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="px-art h-20 w-auto self-start"
    >
      {children}
    </svg>
  )
}

export const flow = { stroke: INK, strokeWidth: 1.5, strokeDasharray: '1.5 3', fill: 'none' }
