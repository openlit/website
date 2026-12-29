// OpenLIT's own icons (openlit-platform packages/ui/src/components/openlit-icons.tsx),
// drawn on lucide's grid so they sit beside its icons, and the map from a
// feature's icon name to its component (as the platform's PluginIcon).
import type { ReactNode, SVGProps } from 'react'
import {
  BellIcon,
  BookOpenIcon,
  FlaskConicalIcon,
  LayersIcon,
  ScaleIcon,
  SparklesIcon,
  TableIcon,
  WandSparklesIcon,
  WaypointsIcon,
} from 'lucide-react'
import type { FeatureIcon as FeatureIconName } from '@/data/features'

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'>

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

function LayoutChartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="10" height="18" rx="2" />
      <path d="M6.5 17v-3" />
      <path d="M9.5 17v-7" />
      <rect x="16" y="3" width="5" height="7" rx="1.5" />
      <rect x="16" y="14" width="5" height="7" rx="1.5" />
    </Icon>
  )
}

function RadarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 12 5.5-5.5" />
      <path d="M12 7a5 5 0 0 0-5 5" />
      <circle cx="15" cy="15.5" r="1" />
    </Icon>
  )
}

function KpiGaugeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 17a9 9 0 0 1 18 0" />
      <path d="m12 17 3.5-4.5" />
      <path d="M12 8v2.5" />
      <path d="m5.6 10.6 1.4 1.4" />
      <path d="m18.4 10.6-1.4 1.4" />
    </Icon>
  )
}

function DataSourceIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <ellipse cx="9" cy="5.5" rx="6" ry="2.5" />
      <path d="M3 5.5v13c0 1.4 2.7 2.5 6 2.5" />
      <path d="M15 5.5V10" />
      <path d="M3 12c0 1.4 2.7 2.5 6 2.5" />
      <path d="M15 15v-2" />
      <path d="M19 15v-2" />
      <path d="M13 15h8v2a4 4 0 0 1-8 0z" />
      <path d="M17 21v1" />
    </Icon>
  )
}

/**
 * OpenLIT's mark: a flame cut from rounded-sm bars, like a trace's spans, in a
 * fire gradient. The still frame of public/static/images/openlit-logo-animated.svg,
 * drawn in its 472 × 472 box. `uid` keeps the gradient and mask ids apart when
 * a page draws the mark more than once.
 */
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

/** The mark as SVG children, in the 0 0 472 472 box. */
export function LogoMark({ uid = 'ol' }: { uid?: string }) {
  const fire = `${uid}-fire`
  const flame = `${uid}-flame`
  return (
    <>
      <defs>
        <linearGradient id={fire} gradientUnits="userSpaceOnUse" x1="236" y1="44" x2="236" y2="428">
          <stop offset="0" stopColor="#FF9D2E" />
          <stop offset=".3" stopColor="#FA7904" />
          <stop offset=".62" stopColor="#FA5A1C" />
          <stop offset="1" stopColor="#F4500F" />
        </linearGradient>
        <mask
          id={flame}
          style={{ maskType: 'alpha' }}
          maskUnits="userSpaceOnUse"
          x="103"
          y="44"
          width="266"
          height="384"
        >
          <path d={FLAME} fill="#000" />
        </mask>
      </defs>
      <g transform="translate(236 440) scale(.9) translate(-236 -440)">
        <g mask={`url(#${flame})`}>
          {BARS.map(([x, y, w]) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={w}
              height={50}
              rx={25}
              fill={`url(#${fire})`}
            />
          ))}
        </g>
      </g>
    </>
  )
}

export function Logo({ className = 'size-7 shrink-0', uid }: { className?: string; uid?: string }) {
  return (
    <svg viewBox="110 78 252 358" aria-hidden="true" className={className}>
      <LogoMark uid={uid} />
    </svg>
  )
}

const ICONS: Record<FeatureIconName, (p: IconProps) => ReactNode> = {
  waypoints: (p) => <WaypointsIcon {...(p as object)} />,
  sparkles: (p) => <SparklesIcon {...(p as object)} />,
  radar: (p) => <RadarIcon {...p} />,
  'layout-chart': (p) => <LayoutChartIcon {...p} />,
  layers: (p) => <LayersIcon {...(p as object)} />,
  'wand-sparkles': (p) => <WandSparklesIcon {...(p as object)} />,
  bell: (p) => <BellIcon {...(p as object)} />,
  'kpi-gauge': (p) => <KpiGaugeIcon {...p} />,
  scale: (p) => <ScaleIcon {...(p as object)} />,
  'flask-conical': (p) => <FlaskConicalIcon {...(p as object)} />,
  table: (p) => <TableIcon {...(p as object)} />,
  'book-open': (p) => <BookOpenIcon {...(p as object)} />,
  'data-source': (p) => <DataSourceIcon {...p} />,
}

export function FeatureIcon({ name, className }: { name: FeatureIconName; className?: string }) {
  return <>{ICONS[name]({ className })}</>
}
