import { cn } from 'lib/utils'

// OpenLIT's mark (a flame cut from rounded bars, see components/shell/openlit-icons.tsx)
// as a loader: a dim flame, then the bars fill in from the left one after another,
// top to bottom, hold, and fade. One ease, (.32, .72, 0, 1); a 70ms stagger.
const FLAME =
  'M103.25 295C103.25 209.266 217.562 142.891 191.75 44.25C252.594 44.25 368.75 132.75 368.75 295C368.75 330.207 354.764 363.973 329.868 388.868C304.973 413.764 271.207 427.75 236 427.75C200.793 427.75 167.027 413.764 142.132 388.868C117.236 363.973 103.25 330.207 103.25 295Z'
const BARS: [number, number, number][] = [
  [125, 44, 189],
  [116, 128, 214],
  [0, 212, 189],
  [266, 212, 131],
  [89, 296, 264],
  [105, 380, 264],
]
// Rows, so the split middle bar's two halves fill together.
const ROW = [0, 1, 2, 2, 3, 4]

const VIEW_BOX = '110 78 252 358'
const ASPECT = 252 / 358

const STYLES = `
.ol-loader-bar {
  transform-box: fill-box;
  transform-origin: left center;
  transform: scaleX(0);
  animation: ol-loader-bar 2.4s infinite;
}
@keyframes ol-loader-bar {
  0% { transform: scaleX(0); opacity: 1; animation-timing-function: cubic-bezier(.32, .72, 0, 1); }
  40% { transform: scaleX(1); opacity: 1; }
  80% { transform: scaleX(1); opacity: 1; animation-timing-function: cubic-bezier(.32, .72, 0, 1); }
  100% { transform: scaleX(1); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ol-loader-bar { animation: none; transform: none; }
}
`

export default function OpenlitLoader({
  size = 56,
  label = 'Loading',
  className,
}: {
  /** Rendered height in px. */
  size?: number
  label?: string
  className?: string
}) {
  const width = Math.round(size * ASPECT)
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn('relative inline-block shrink-0', className)}
      style={{ width, height: size }}
    >
      <style>{STYLES}</style>
      <span className="sr-only">{label}</span>
      <svg aria-hidden viewBox={VIEW_BOX} width={width} height={size} className="block">
        <defs>
          <linearGradient
            id="ol-loader-fire"
            gradientUnits="userSpaceOnUse"
            x1="236"
            y1="44"
            x2="236"
            y2="428"
          >
            <stop offset="0" stopColor="#FF9D2E" />
            <stop offset=".3" stopColor="#FA7904" />
            <stop offset=".62" stopColor="#FA5A1C" />
            <stop offset="1" stopColor="#F4500F" />
          </linearGradient>
          <clipPath id="ol-loader-flame">
            <path d={FLAME} />
          </clipPath>
        </defs>
        <g transform="translate(236 440) scale(.9) translate(-236 -440)">
          <g clipPath="url(#ol-loader-flame)">
            {BARS.map(([x, y, w]) => (
              <rect
                key={`dim-${x}-${y}`}
                x={x}
                y={y}
                width={w}
                height={50}
                rx={25}
                className="fill-stone-300 dark:fill-stone-800"
              />
            ))}
            {BARS.map(([x, y, w], i) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={w}
                height={50}
                rx={25}
                fill="url(#ol-loader-fire)"
                className="ol-loader-bar"
                style={{ animationDelay: `${ROW[i] * 70}ms` }}
              />
            ))}
          </g>
        </g>
      </svg>
    </span>
  )
}
