import type { ReactNode } from 'react'
import { reveal } from '@/components/ui/reveal'
import { Cube, D1, D2, D3, DitherDefs, DitherIcon as Icon, flow, INK } from '@/components/ui/dither'
import { messages, type Locale } from 'lib/i18n/config'

/*
 * "Tailored to your team": one big dithered scene (spend goes in, an ROI
 * gauge comes out), what you bring (your data), then eight cells, each with a
 * small dithered pixel drawing. All the drawings share three dither patterns,
 * defined once below. Server-rendered; the only motion is the dotted flow,
 * which stops under reduced motion. Illustrative figures.
 */

/* ─── The big scene ─────────────────────────────────────────────────────── */

function Scene() {
  return (
    <svg
      viewBox="0 0 400 250"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="px-art w-full"
    >
      {/* The platform: every agent, every team. */}
      <path d="M200 92 L344 164 L200 236 L56 164Z" fill={D3} />
      <path d="M56 164 L200 236 V248 L56 176Z" fill={D1} />
      <path d="M200 236 L344 164 V176 L200 248Z" fill={D2} />
      {/* Tiles on it. */}
      <path d="M128 164 L164 182 L128 200 L92 182Z" fill={D2} opacity={0.5} />
      <path d="M272 164 L308 182 L272 200 L236 182Z" fill={D2} opacity={0.5} />
      <path d="M200 200 L236 218 L200 236 L164 218Z" fill={D2} opacity={0.4} />
      {/* Agents around the meter. */}
      <Cube x={118} y={150} w={34} h={18} />
      <Cube x={284} y={150} w={34} h={18} />
      <Cube x={206} y={190} w={28} h={14} />
      {/* The meter in the middle: a tower with a bar read-out on its face. */}
      <Cube x={200} y={84} w={64} h={64} />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M176 ${122 + i * 12} L194 ${131 + i * 12}`}
          stroke={INK}
          strokeWidth={4}
          opacity={0.25 + i * 0.2}
        />
      ))}
      {/* Spend in: a coin. */}
      <circle cx={62} cy={50} r={22} fill={D2} />
      <circle cx={62} cy={50} r={22} fill="none" stroke={INK} strokeWidth={2} />
      <text
        x={62}
        y={58}
        textAnchor="middle"
        fontFamily="monospace"
        fontWeight={700}
        fontSize={22}
        style={{ fill: 'var(--fp-bg)' }}
      >
        $
      </text>
      {/* ROI out: a gauge. */}
      <circle
        cx={340}
        cy={46}
        r={24}
        fill="none"
        stroke={INK}
        strokeWidth={2}
        strokeDasharray="3 2"
      />
      <circle cx={340} cy={46} r={16} fill={D3} />
      <path d="M340 46 L352 32" stroke={INK} strokeWidth={3} />
      <rect x={337} y={43} width={6} height={6} fill={INK} />
      {/* The flow: spend → meter → ROI. */}
      <path className="tm-flow" d="M86 54 C130 60 170 74 196 90" {...flow} />
      <path className="tm-flow" d="M206 88 C240 70 290 54 314 48" {...flow} />
    </svg>
  )
}

/* ─── The cells ─────────────────────────────────────────────────────────── */

const RECEIPT = 'M48 6 H92 V70 L86 74 L80 70 L74 74 L68 70 L62 74 L56 70 L48 74Z'

/** The eight cells' drawings, in the order of COPY's cells. */
const ICONS: ReactNode[] = [
  // Cost per run
  <Icon key="cost">
    <path d={RECEIPT} fill={D3} />
    <path d={RECEIPT} fill="none" stroke={INK} strokeWidth={1.5} />
    {[16, 26, 36, 46].map((y, i) => (
      <rect key={y} x={55} y={y} width={i === 3 ? 30 : 18 + i * 4} height={4} fill={D1} />
    ))}
    <circle cx={104} cy={56} r={12} fill={D1} />
  </Icon>,
  // Value per outcome
  <Icon key="value">
    {[10, 32, 54].map((y) => (
      <g key={y}>
        <rect x={28} y={y} width={16} height={16} fill="none" stroke={INK} strokeWidth={1.5} />
        <path
          d={`M31 ${y + 8} L35 ${y + 12} L41 ${y + 4}`}
          stroke={INK}
          strokeWidth={2}
          fill="none"
        />
        <path d={`M50 ${y + 8} H90`} {...flow} />
      </g>
    ))}
    <circle cx={106} cy={40} r={16} fill={D2} />
  </Icon>,
  // ROI per agent
  <Icon key="roi">
    <rect x={34} y={50} width={18} height={24} fill={D3} />
    <rect x={60} y={36} width={18} height={38} fill={D2} />
    <rect x={86} y={18} width={18} height={56} fill={D1} />
    <path d="M30 44 L58 30 L84 12 L104 6" {...flow} />
    <path d="M98 4 L106 5 L103 12" stroke={INK} strokeWidth={2} fill="none" />
  </Icon>,
  // Before AI, and with it
  <Icon key="before">
    {[12, 34, 56].map((y) => (
      <g key={y}>
        <circle cx={34} cy={y + 3} r={4} fill={D1} />
        <rect x={29} y={y + 8} width={10} height={6} fill={D2} />
        <path d={`M46 ${y + 8} H86`} {...flow} />
      </g>
    ))}
    <Cube x={106} y={22} w={30} h={20} />
  </Icon>,
  // Where to save
  <Icon key="save">
    <circle cx={62} cy={36} r={22} fill={D3} />
    <circle cx={62} cy={36} r={22} fill="none" stroke={INK} strokeWidth={2} />
    <path d="M78 52 L96 70" stroke={INK} strokeWidth={6} />
    <text
      x={62}
      y={44}
      textAnchor="middle"
      fontFamily="monospace"
      fontWeight={700}
      fontSize={20}
      fill={INK}
    >
      $
    </text>
    <path d="M100 20 H122 M100 30 H116" {...flow} />
  </Icon>,
  // Budgets and alerts
  <Icon key="budget">
    <path
      d="M34 62 A36 36 0 0 1 106 62"
      fill="none"
      stroke={INK}
      strokeWidth={2}
      strokeDasharray="3 3"
    />
    <path d="M44 62 A26 26 0 0 1 96 62 Z" fill={D3} />
    <path d="M70 62 L88 36" stroke={INK} strokeWidth={3} />
    <rect x={66} y={58} width={8} height={8} fill={INK} />
    <rect x={112} y={14} width={4} height={14} fill={INK} />
    <rect x={112} y={32} width={4} height={4} fill={INK} />
  </Icon>,
  // Reports finance trusts
  <Icon key="reports">
    <rect
      x={30}
      y={6}
      width={80}
      height={68}
      fill="none"
      stroke={INK}
      strokeWidth={1.5}
      strokeDasharray="2 2"
    />
    <rect x={30} y={6} width={80} height={9} fill={D2} />
    {[22, 32, 42, 52, 62].map((y, i) => (
      <g key={y}>
        <rect x={38} y={y} width={4} height={4} fill={INK} />
        <rect x={46} y={y} width={[40, 28, 52, 22, 46][i]} height={4} fill={i === 4 ? D1 : D2} />
      </g>
    ))}
  </Icon>,
  // Your data stays yours
  <Icon key="yours">
    <rect
      x={32}
      y={8}
      width={70}
      height={64}
      fill="none"
      stroke={INK}
      strokeWidth={1.5}
      strokeDasharray="3 3"
    />
    <Cube x={66} y={20} w={36} h={22} />
    <rect x={92} y={44} width={18} height={14} fill={D1} />
    <path d="M95 44 V38 A6 6 0 0 1 107 38 V44" fill="none" stroke={INK} strokeWidth={2} />
  </Icon>,
]

/* ─── The words ─────────────────────────────────────────────────────────── */

const COPY = messages({
  en: {
    cells: [
      {
        title: 'Cost per run',
        body: 'Every call priced to the cent, by model, agent, team and customer.',
      },
      {
        title: 'Value per outcome',
        body: 'Tie each run to what it did: a ticket closed, an hour saved, a deal moved.',
      },
      {
        title: 'ROI per agent',
        body: 'Spend against value for every agent, so you know which ones pay off.',
      },
      {
        title: 'Before AI, and with it',
        body: 'Set what a task cost done by people against the same task done by AI.',
      },
      {
        title: 'Where to save',
        body: 'Cheaper models with the same answers, caching, runaway loops: found and priced.',
      },
      {
        title: 'Budgets and alerts',
        body: 'A budget for each agent or team, and a heads-up before it runs over.',
      },
      {
        title: 'Reports finance trusts',
        body: 'Monthly ROI by team and agent, ready for the budget review.',
      },
      {
        title: 'Your data stays yours',
        body: 'Self-host it, or read where your data already lives. Nothing leaves your infra.',
      },
    ],
    steps: [
      '1. an agent runs',
      '2. we price the call',
      '3. tie it to an outcome',
      '4. ROI per agent',
    ],
    bring: 'You bring',
    data: 'Your data.',
    dataBody: 'Wherever your AI calls already land. Nothing to move, nothing to rewrite:',
    sdk: 'Or one line of the OpenLIT SDK',
  },
  zh: {
    cells: [
      { title: '每次运行的成本', body: '每次调用精确到分，可按模型、智能体、团队和客户拆分。' },
      {
        title: '每个结果的价值',
        body: '把每次运行和它的成果挂钩：关掉一张工单、省下一小时、推进一笔交易。',
      },
      { title: '每个智能体的 ROI', body: '每个智能体的花费对照价值，哪些值回票价，一目了然。' },
      { title: '用 AI 之前与之后', body: '同一项任务，人工做花多少，AI 做花多少，放在一起比。' },
      {
        title: '哪里能省',
        body: '答案相同的更便宜模型、缓存、失控的循环：一一找出，算好价格。',
      },
      { title: '预算与告警', body: '为每个智能体或团队设定预算，超支之前就提醒你。' },
      { title: '财务信得过的报告', body: '按团队和智能体出月度 ROI，直接用于预算评审。' },
      {
        title: '数据始终归你',
        body: '自行部署，或在数据现有的位置直接读取。数据不会离开你的基础设施。',
      },
    ],
    steps: ['1. 智能体运行', '2. 我们为调用定价', '3. 关联到成果', '4. 每个智能体的 ROI'],
    bring: '你只需提供',
    data: '你的数据。',
    dataBody: 'AI 调用记录在哪里，就从哪里读。不用迁移，不用改代码：',
    sdk: '或者接入一行 OpenLIT SDK',
  },
})

/* ─── What you bring ────────────────────────────────────────────────────── */

const SOURCES = [
  { name: 'ClickHouse', logo: '/static/images/datasources/clickhouse-mono.svg' },
  { name: 'Grafana', logo: '/static/images/datasources/grafana.svg' },
  { name: 'Prometheus', logo: '/static/images/datasources/prometheus.svg' },
  { name: 'Cursor', logo: '/static/images/integrations/cursor.svg' },
]

/** A pixel bird, two frames of wingbeat. */
function Bird({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 13 7" aria-hidden="true" shapeRendering="crispEdges" className={className}>
      <g className="tm-wing-up" fill={INK}>
        <rect x={0} y={0} width={2} height={1} />
        <rect x={2} y={1} width={2} height={1} />
        <rect x={4} y={2} width={2} height={1} />
        <rect x={7} y={2} width={2} height={1} />
        <rect x={9} y={1} width={2} height={1} />
        <rect x={11} y={0} width={2} height={1} />
      </g>
      <g className="tm-wing-down" fill={INK}>
        <rect x={0} y={5} width={2} height={1} />
        <rect x={2} y={4} width={2} height={1} />
        <rect x={4} y={3} width={2} height={1} />
        <rect x={7} y={3} width={2} height={1} />
        <rect x={9} y={4} width={2} height={1} />
        <rect x={11} y={5} width={2} height={1} />
      </g>
      <rect x={6} y={3} width={1} height={2} fill={INK} />
    </svg>
  )
}

export default function CfTeam({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale]
  return (
    <div className="relative" data-loop>
      <DitherDefs />
      {/* Two birds crossing above it, like over the hero's hills. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-16 h-12 overflow-hidden"
      >
        <div className="tm-fly absolute inset-y-0 left-0 w-full">
          <div className="absolute right-full top-0 h-full w-16">
            <Bird className="absolute left-6 top-3 w-7" />
            <Bird className="tm-flap-late absolute left-0 top-0 w-4 opacity-70" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-px bg-fp-line md:grid-cols-[1.5fr_1fr]">
        {/* The scene. */}
        <div className="flex flex-col bg-fp-bg">
          <div className="flex flex-1 items-center px-6 py-10 sm:px-12" {...reveal(0)}>
            <Scene />
          </div>
          <div className="border-t border-fp-line px-5 py-3 font-mono text-[12px] text-fp-ink3">
            <p className="flex flex-wrap gap-x-6 gap-y-1">
              {t.steps.map((step) => (
                <span key={step}>{step}</span>
              ))}
            </p>
          </div>
        </div>

        {/* What you bring. */}
        <div className="flex flex-col justify-center bg-fp-bg px-6 py-10 sm:px-10">
          <div {...reveal(1)}>
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-fp-ink3">
              {t.bring}
            </p>
            <h3 className="mt-3 text-[26px] font-medium leading-tight">{t.data}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-fp-ink2">{t.dataBody}</p>
            <ul className="mt-6 grid grid-cols-2 gap-px border border-fp-line bg-fp-line">
              {SOURCES.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center gap-3 bg-fp-bg px-4 py-3.5 text-[14px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.logo}
                    alt=""
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className="lm-logo size-5"
                  />
                  {s.name}
                </li>
              ))}
              <li className="col-span-2 flex items-center gap-3 bg-fp-bg px-4 py-3.5 text-[14px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/static/images/openlit-logo.svg"
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  decoding="async"
                  className="size-5"
                />
                {t.sdk}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* The eight. */}
      <ul className="grid gap-px border-t border-fp-line bg-fp-line sm:grid-cols-2 lg:grid-cols-4">
        {t.cells.map((c, i) => (
          <li key={c.title} className="bg-fp-bg px-6 py-8 sm:px-8">
            <div className="flex h-full flex-col" {...reveal(i % 4)}>
              {ICONS[i]}
              <h3 className="mt-6 text-[17px] font-medium">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fp-ink2">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
