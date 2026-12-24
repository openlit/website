import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  PLAN_COLUMNS,
  PRICING,
  PRICING_COMPARE,
  PRICING_FAQ,
  type Cell,
  type Plan,
  type PlanLink,
} from '@/data/pricing'
import { pageWords } from 'lib/i18n/words'
import siteMetadata from '@/data/siteMetadata'
import { WaitlistButton } from '@/components/shell/waitlist'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { FaqGrid } from '@/components/ui/faq'
import { Table } from '@/components/ui/table'
import { GithubIcon } from '@/components/ui/brand-icons'
import { reveal } from '@/components/ui/reveal'
import { SceneHero } from '@/components/ui/hero'
import { Tile, TileGrid } from '@/components/ui/tiles'
import { HeroCtas } from '@/components/home/cv-hero-bits'
import { pixelFont } from '@/components/home/pixel-font'
import CfCta from '@/components/home/cf-cta'
import PlanSwitch from '@/components/pricing/plan-switch'
import { Emblem } from '@/components/pricing/emblem'
import { hasPixelFont, localePath, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { ui } from 'lib/i18n/ui'
import { cn } from 'lib/utils'

/*
 * /pricing, built like a feature page: a hero with its own playable scene
 * (the plans as a staircase), then one framed column of blocks: the big
 * Cloud | Self-hosted switch with each side's plans, the comparison table,
 * questions, and the closing call. Every word comes from data/pricing.ts
 * (or its translation).
 */

const LevelsScene = dynamic(() => import('@/components/pricing/levels-scene'))

function data(locale: Locale) {
  const w = pageWords(locale, 'pricing', { PRICING, PRICING_COMPARE, PRICING_FAQ })
  return { t: w.PRICING, compare: w.PRICING_COMPARE, faq: w.PRICING_FAQ }
}

const GAP = 'pt-[clamp(3.5rem,7cqi,6.5rem)]'

/** Each plan's colour: its bullets, its tag, the top of its card. */
const TONE: Record<Plan['id'], string> = {
  self: '#8a8f9c',
  free: '#a5d827',
  pro: '#fa7904',
  max: '#7c8cff',
  enterprise: '#e0a92e',
  'self-enterprise': '#e0a92e',
}

function href(to: Exclude<PlanLink, 'waitlist'>, locale: Locale) {
  return {
    contact: localePath(locale, '/contact'),
    github: siteMetadata.siteRepo,
  }[to]
}

function PlanButton({
  to,
  label,
  primary,
  locale,
}: {
  to: PlanLink
  label: string
  primary: boolean
  locale: Locale
}) {
  const look = {
    variant: primary ? ('default' as const) : ('outline' as const),
    size: 'lg' as const,
    className: cn('w-full', !primary && 'text-fp-ink'),
  }
  if (to === 'waitlist') return <WaitlistButton {...look}>{label}</WaitlistButton>
  return (
    <Button
      href={href(to, locale)}
      external={to === 'github'}
      variant={primary ? 'default' : 'outline'}
      size="lg"
      className={cn('w-full', !primary && 'text-fp-ink')}
    >
      {to === 'github' && <GithubIcon aria-hidden="true" />}
      {label}
    </Button>
  )
}

/** A plan's card; a wide one (Enterprise under the Cloud plans) is a row: name, list, button. */
function PlanCard({
  plan: p,
  locale,
  i,
  wide,
}: {
  plan: Plan
  locale: Locale
  i: number
  wide?: boolean
}) {
  const { t } = data(locale)
  const n = numbers(locale)
  const latin = hasPixelFont(locale)
  const price = typeof p.price === 'number' ? n.usd(p.price) : p.price
  const tone = TONE[p.id]
  const buttons = (
    <div className={cn(!wide && 'mt-6')}>
      <PlanButton
        to={p.cta.to}
        label={p.cta.label}
        primary={!!p.recommended || p.id === 'self' || !!wide}
        locale={locale}
      />
    </div>
  )
  return (
    <Tile
      as="article"
      aria-labelledby={`plan-${p.id}`}
      className={cn(
        'relative flex flex-col px-6 sm:px-7',
        wide ? 'py-8' : 'pb-9 pt-8',
        p.recommended ? 'bg-fp-surface' : 'bg-fp-bg',
        wide && 'md:col-span-3'
      )}
    >
      {/* The plan's colour along the top; the recommended one's is thicker. */}
      <span
        aria-hidden="true"
        className={cn('absolute inset-x-0 top-0', p.recommended ? 'h-1.5' : 'h-[3px]')}
        style={{ background: tone }}
      />
      <div
        className={cn(
          'flex flex-col',
          wide &&
            'md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,13rem)] md:items-center md:gap-x-8'
        )}
        {...reveal(i)}
      >
        <div className="flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <Emblem id={p.id} className="size-11" />
            <span className="flex flex-col items-end gap-2">
              <span
                aria-hidden="true"
                className={`${pixelFont.className} text-[9px] leading-none`}
                style={{ color: `color-mix(in oklab, ${tone}, black var(--px-deepen))` }}
              >
                {p.tag}
              </span>
              {p.recommended && (
                <span
                  className={cn(
                    'bg-[#fa7904] px-2 py-1 leading-none text-[#120c08] shadow-[2px_2px_0_#7a3a02]',
                    latin ? `${pixelFont.className} text-[8px] uppercase` : 'text-[12px] font-bold'
                  )}
                >
                  {t.recommended}
                </span>
              )}
            </span>
          </div>
          <h3 id={`plan-${p.id}`} className="mt-5 text-[22px] font-medium leading-tight">
            {p.name}
          </h3>
          <p
            className={cn(
              'mt-1.5 text-[15px] leading-snug text-fp-ink2',
              !wide && 'lg:min-h-[2lh]'
            )}
          >
            {p.line}
          </p>
          {!wide && (
            <>
              <p
                className={cn(
                  'pixel-shadow mt-6 flex h-14 items-end leading-none text-fp-ink',
                  latin || typeof p.price === 'number'
                    ? `${pixelFont.className} uppercase`
                    : 'font-sans font-bold',
                  typeof p.price === 'number'
                    ? 'text-[clamp(2.25rem,3.4cqi,3rem)]'
                    : latin
                      ? 'text-[clamp(1.25rem,1.9cqi,1.6rem)]'
                      : 'text-[clamp(1.6rem,2.4cqi,2rem)]'
                )}
              >
                {price}
                {p.per && (
                  <span className="ms-1.5 font-sans text-[18px] normal-case text-fp-ink2">
                    {p.per}
                  </span>
                )}
              </p>
              {p.priceNote && (
                <p className="mt-3 text-[13px] leading-snug text-fp-ink3">{p.priceNote}</p>
              )}
              {buttons}
            </>
          )}
        </div>
        <div className="flex flex-col">
          <p
            className={cn(
              'mt-8 border-t border-dashed border-fp-line2 pt-5 text-[13px] text-fp-ink3',
              wide && 'md:mt-0 md:border-t-0 md:pt-0'
            )}
          >
            {p.intro}
          </p>
          <ul
            className={cn(
              'mt-3 flex flex-col gap-2.5',
              wide && 'lg:grid lg:grid-cols-2 lg:gap-x-8'
            )}
          >
            {p.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-[15px] leading-snug text-fp-ink2">
                <span
                  aria-hidden="true"
                  className="mt-[0.4em] size-2 shrink-0"
                  style={{ background: tone, boxShadow: '2px 2px 0 rgba(0,0,0,0.35)' }}
                />
                {pt}
              </li>
            ))}
          </ul>
        </div>
        {wide && <div className="mt-8 md:mt-0">{buttons}</div>}
      </div>
    </Tile>
  )
}

/** A pixel tick, or a dash: each with its words for screen readers. */
function CellMark({ v, yes, no, pro }: { v: Cell; yes: string; no: string; pro?: boolean }) {
  if (v === true)
    return (
      <>
        <svg
          viewBox="0 0 8 7"
          aria-hidden="true"
          shapeRendering="crispEdges"
          className="mx-auto h-3 w-auto"
        >
          <path
            d="M0 3h2v1H0zM1 4h2v1H1zM2 5h2v2H2zM4 3h1v3H4zM5 2h1v2H5zM6 1h1v2H6zM7 0h1v2H7z"
            fill={pro ? '#fa7904' : '#a5d827'}
          />
        </svg>
        <span className="sr-only">{yes}</span>
      </>
    )
  if (v === false)
    return (
      <>
        <span aria-hidden="true" className="inline-block h-[3px] w-3 bg-fp-ink3 align-middle" />
        <span className="sr-only">{no}</span>
      </>
    )
  return <span className="text-[13px] leading-snug text-fp-ink">{v}</span>
}

/** The table for one side of the switch, with only that side's columns. */
function CompareTable({ locale, side }: { locale: Locale; side: 'cloud' | 'self' }) {
  const { t, compare } = data(locale)
  const cols = PLAN_COLUMNS.flatMap((col, i) =>
    (side === 'self') === (col === 'self') || col === 'enterprise' ? [{ col, i }] : []
  )
  const c = t.compare
  const latin = hasPixelFont(locale)
  const sticky = 'sticky start-0 z-10 bg-fp-bg'
  return (
    <div data-compare={side}>
      <p className="px-5 pt-8 text-center text-[13px] text-fp-ink3 sm:hidden" aria-hidden="true">
        {c.scroll} →
      </p>
      <Table
        caption={c.title}
        className="mt-6 border-t border-fp-line sm:mt-12"
        tableClassName={cn(
          'border-collapse text-start',
          side === 'self' ? 'min-w-[30rem]' : 'min-w-[46rem]'
        )}
        {...reveal(2)}
      >
        <thead>
          <tr className="border-b border-fp-line">
            <th
              scope="col"
              className={cn(
                sticky,
                'w-[36%] px-5 py-5 text-start text-[13px] font-normal text-fp-ink3 sm:px-8'
              )}
            >
              {c.feature}
            </th>
            {cols.map(({ col }) => (
              <th
                key={col}
                scope="col"
                className={cn(
                  'px-3 py-5 text-center align-bottom',
                  col === 'pro' && 'bg-[#fa7904]/[0.07]'
                )}
              >
                <span className="flex flex-col items-center gap-2.5">
                  <Emblem id={col} className="size-7" />
                  <span
                    className={cn(
                      'leading-none text-fp-ink',
                      latin
                        ? `${pixelFont.className} text-[9px] uppercase`
                        : 'text-[14px] font-bold'
                    )}
                  >
                    {c.columns[col]}
                  </span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        {compare.map((g) => (
          <tbody key={g.group}>
            <tr>
              <th
                scope="colgroup"
                colSpan={cols.length + 1}
                className="border-b border-fp-line bg-fp-surface px-5 pb-3 pt-7 text-start sm:px-8"
              >
                <span
                  className={cn(
                    'text-(--px-orange) sticky start-5 sm:start-8',
                    latin
                      ? `${pixelFont.className} text-[10px] uppercase leading-none`
                      : 'text-[14px] font-bold'
                  )}
                >
                  {g.group}
                </span>
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.name} className="border-b border-fp-line">
                <th
                  scope="row"
                  className={cn(
                    sticky,
                    'px-5 py-3.5 text-start text-[14px] font-normal leading-snug text-fp-ink2 sm:px-8'
                  )}
                >
                  {r.feature ? (
                    <Link
                      href={localePath(locale, `/features/${r.feature}`)}
                      className="hit ease-(--ease-out) relative rounded-sm underline decoration-fp-line2 underline-offset-4 outline-none transition-colors duration-150 hover:text-fp-ink hover:decoration-[#fa7904] focus-visible:ring-2 focus-visible:ring-[#fa7904]/60"
                    >
                      {r.name}
                    </Link>
                  ) : (
                    r.name
                  )}
                </th>
                {cols.map(({ col, i }) => (
                  <td
                    key={col}
                    className={cn(
                      'px-3 py-3.5 text-center',
                      col === 'pro' && 'bg-[#fa7904]/[0.07]'
                    )}
                  >
                    <CellMark v={r.cells[i]} yes={c.yes} no={c.no} pro={col === 'pro'} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </Table>
    </div>
  )
}

export default function PricingContent({ locale = 'en' }: { locale?: Locale }) {
  const { t, faq } = data(locale)
  const latin = hasPixelFont(locale)
  return (
    <div className="cv bg-fp-bg text-fp-ink">
      {/* Hero: the words and the way in, then the plans' staircase to play with. */}
      <SceneHero
        id="pricing-title"
        line={t.hero.line}
        pixel={t.hero.pixel}
        sub={t.hero.sub}
        latin={latin}
        actions={<HeroCtas locale={locale} />}
        scene={<LevelsScene locale={locale} label={t.hero.play} />}
      />

      <Frame>
        <Block className={GAP} id="plans" labelledBy="plans-title">
          <SectionHead id="plans-title" title={t.plansTitle} />
          <div className="mt-10 pb-0" {...reveal(2)}>
            <PlanSwitch
              label={t.switch.label}
              cloud={t.switch.cloud}
              self={t.switch.self}
              latin={latin}
              cloudPanel={
                <>
                  <p className="mx-auto mt-8 max-w-xl px-5 text-center text-[15px] leading-relaxed text-fp-ink2">
                    {t.cloudNote}
                  </p>
                  <TileGrid as="div" className="mt-10 md:grid-cols-3">
                    {t.cloudPlans.map((p, i) => (
                      <PlanCard
                        key={p.id}
                        plan={p}
                        locale={locale}
                        i={i}
                        wide={p.id === 'enterprise'}
                      />
                    ))}
                  </TileGrid>
                </>
              }
              selfPanel={
                <>
                  <p className="mx-auto mt-8 max-w-xl px-5 text-center text-[15px] leading-relaxed text-fp-ink2">
                    {t.selfNote}
                  </p>
                  <TileGrid as="div" className="mt-10 md:grid-cols-2">
                    {t.selfPlans.map((p, i) => (
                      <PlanCard key={p.id} plan={p} locale={locale} i={i} />
                    ))}
                  </TileGrid>
                </>
              }
            />
          </div>
        </Block>

        <Block className={GAP} id="compare" labelledBy="compare-title">
          <SectionHead id="compare-title" title={t.compare.title} />
          <CompareTable locale={locale} side="cloud" />
          <CompareTable locale={locale} side="self" />
        </Block>

        <Block className={GAP} id="faq" labelledBy="faq-title">
          <SectionHead id="faq-title" title={t.faqTitle} />
          <FaqGrid items={faq} className="mt-12 border-t border-fp-line" locale={locale} />
          <p className="border-t border-fp-line py-6 text-center text-[14px] text-fp-ink2">
            {t.questions}{' '}
            <a
              href={`mailto:${siteMetadata.email}`}
              className="hit relative rounded-sm text-fp-ink underline decoration-fp-line2 underline-offset-4 outline-none hover:decoration-[#fa7904] focus-visible:ring-2 focus-visible:ring-[#fa7904]/60"
            >
              {siteMetadata.email}
            </a>
          </p>
        </Block>

        <Block closed label={ui(locale).waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
