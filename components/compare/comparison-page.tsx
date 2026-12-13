import { Fragment } from 'react'
import Link from 'next/link'
import { ArrowRightIcon, CheckIcon, GitCompare, MinusIcon, XIcon } from 'lucide-react'
import { Github } from '@/components/ui/brand-icons'
import { Button } from '@/components/ui/button'
import { CardLink } from '@/components/ui/card-link'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { TileGrid } from '@/components/ui/tiles'
import { FaqGrid } from '@/components/ui/faq'
import { ArticleBar, BarDot } from '@/components/shell/article-bar'
import { GET_STARTED_URL } from '@/components/shell/links'
import CfCta from '@/components/home/cf-cta'
import { pixelFont } from '@/components/home/pixel-font'
import { compareFaq, competitorsIn, type Competitor } from '@/data/comparisons'
import { COMPARE } from '@/data/compare'
import { COMPARE_ZH } from '@/data/compare.zh'
import siteMetadata from '@/data/siteMetadata'
import { localePath, type Locale } from 'lib/i18n/config'
import { hrefIn } from 'lib/i18n/shell'
import { ui } from 'lib/i18n/ui'
import { COMPARE_UPDATED } from 'constants/site-dates'
import { formatDateIn } from 'lib/i18n/dates'
import {
  alternativesShortAnswer,
  getAlternatives,
  getAlternativesRoundup,
} from '@/data/best-guides'
import { CompareHero } from './compare-parts'

/*
 * /compare/<slug>, in the home page's look. Top to bottom it answers what a
 * buyer asks: how do they differ (a count, then the verdict), what exactly
 * does each do (the table), what else is there (alternatives), and the
 * common questions. Every word is in the server HTML.
 */

type PageCopy = typeof COMPARE.page
const GAP = 'pt-[clamp(3rem,6cqi,5rem)]'

function Value({ value, us }: { value: boolean | string; us?: boolean }) {
  if (value === true) {
    return (
      <CheckIcon
        aria-label="✓"
        className={`size-4.5 mx-auto ${us ? 'text-(--px-orange)' : 'text-fp-ink'}`}
      />
    )
  }
  if (value === false) return <XIcon aria-label="✗" className="text-fp-ink3/70 mx-auto size-4" />
  return (
    <span className="text-[12px] leading-snug text-fp-ink2 [overflow-wrap:anywhere] sm:text-[13px]">
      {value}
    </span>
  )
}

/** The counts and the two "pick this when" lists. */
function Glance({ competitor, t }: { competitor: Competitor; t: PageCopy }) {
  return (
    <>
      <SectionHead id="glance" title={t.glance} sub={t.glanceSub} />
      <TileGrid as="div" className="mt-10 md:grid-cols-2">
        <div className="bg-fp-bg p-6 sm:p-8">
          <h3 className="text-(--px-orange) text-[17px] font-medium">{t.chooseOpenlit}</h3>
          <ul className="mt-4 space-y-3">
            {competitor.summary.chooseOpenlit.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed">
                <CheckIcon aria-hidden className="text-(--px-orange) mt-1 size-4 shrink-0" />
                <span className="text-fp-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-fp-bg p-6 sm:p-8">
          <h3 className="text-[17px] font-medium text-fp-ink">
            {t.chooseCompetitor(competitor.name)}
          </h3>
          <ul className="mt-4 space-y-3">
            {competitor.summary.chooseCompetitor.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed">
                <MinusIcon aria-hidden className="mt-1 size-4 shrink-0 text-fp-ink3" />
                <span className="text-fp-ink2">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </TileGrid>
    </>
  )
}

function FeatureTable({ competitor, t }: { competitor: Competitor; t: PageCopy }) {
  return (
    <>
      <SectionHead id="features" title={t.tableTitle} />
      <div className="mt-10 overflow-x-auto border-t border-fp-line">
        <table className="w-full table-fixed border-collapse text-[14px] sm:text-[15px]">
          <caption className="sr-only">{t.tableCaption(competitor.name)}</caption>
          <thead>
            <tr className="border-b border-fp-line text-[14px]">
              <th scope="col" className="px-4 py-4 text-left font-normal text-fp-ink3 sm:px-8">
                {t.feature}
              </th>
              <th
                scope="col"
                className="text-(--px-orange) w-[26%] px-2 py-4 text-center font-medium sm:w-[22%] sm:px-3"
              >
                OpenLIT
              </th>
              <th
                scope="col"
                className="w-[26%] px-2 py-4 text-center font-medium text-fp-ink [overflow-wrap:anywhere] sm:w-[22%] sm:px-3"
              >
                {competitor.name}
              </th>
            </tr>
          </thead>
          <tbody>
            {competitor.features.map((section) => (
              <Fragment key={section.category}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={3}
                    className="bg-fp-surface px-4 py-2.5 text-left sm:px-8"
                  >
                    <span
                      className={`${pixelFont.className} text-(--px-orange) text-[9px] uppercase leading-none`}
                    >
                      {section.category}
                    </span>
                  </th>
                </tr>
                {section.features.map((f) => (
                  <tr
                    key={f.name}
                    className="hover:bg-fp-surface/60 border-t border-fp-line transition-colors"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 text-left font-normal text-fp-ink sm:px-8"
                    >
                      {f.name}
                    </th>
                    <td className="px-2 py-3.5 text-center sm:px-3">
                      <Value value={f.openlit} us />
                    </td>
                    <td className="px-2 py-3.5 text-center sm:px-3">
                      <Value value={f.competitor} />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-fp-line px-5 py-4 text-[13px] text-fp-ink3">
        <span className="inline-flex items-center gap-1.5">
          <CheckIcon aria-hidden className="text-(--px-orange) size-3.5" /> {t.legend.yes}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <XIcon aria-hidden className="size-3.5" /> {t.legend.no}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-px w-3 bg-fp-ink2" /> {t.legend.note}
        </span>
      </p>
    </>
  )
}

function Alternatives({
  competitor,
  locale,
  t,
}: {
  competitor: Competitor
  locale: Locale
  t: PageCopy
}) {
  const tools = getAlternatives(competitor.slug, locale)
  const roundup = getAlternativesRoundup(competitor.slug, locale)
  if (tools.length === 0) return null
  const cols = [t.altCols.alternative, t.altCols.license, t.altCols.selfHost, t.altCols.bestFor]
  return (
    <Block className={GAP} labelledBy="alternatives">
      <SectionHead
        id="alternatives"
        title={t.altTitle(competitor.name)}
        sub={alternativesShortAnswer(competitor.name, tools, locale)}
      />
      <div className="mt-10 overflow-x-auto border-t border-fp-line">
        <table className="w-full min-w-[40rem] border-collapse text-[15px]">
          <caption className="sr-only">{t.altTitle(competitor.name)}</caption>
          <thead>
            <tr className="border-b border-fp-line text-[14px]">
              {cols.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`py-4 text-left font-normal text-fp-ink3 ${i === 0 ? 'px-5 sm:px-8' : 'px-3'}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.name} className="border-t border-fp-line first:border-t-0">
                <th scope="row" className="px-5 py-3.5 text-left font-medium text-fp-ink sm:px-8">
                  {tool.compareSlug && tool.compareSlug !== competitor.slug ? (
                    <Link
                      href={localePath(locale, `/compare/${tool.compareSlug}`)}
                      className="hover:text-(--px-orange) underline decoration-fp-line2 underline-offset-4"
                    >
                      {tool.name}
                    </Link>
                  ) : (
                    tool.name
                  )}
                </th>
                <td className="px-3 py-3.5 text-fp-ink2">{tool.license}</td>
                <td className="px-3 py-3.5 text-fp-ink2">{tool.selfHost}</td>
                <td className="px-3 py-3.5 text-fp-ink2">{tool.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-fp-line px-5 py-4 text-center text-[14px] text-fp-ink3">
        {roundup ? (
          <>
            {t.roundup}{' '}
            <Link
              href={hrefIn(locale, roundup.href)}
              className="hover:text-(--px-orange) text-fp-ink2 underline decoration-fp-line2 underline-offset-4"
            >
              {roundup.label}
            </Link>
          </>
        ) : (
          <>
            {t.rankedBefore}
            <Link
              href={localePath(locale, '/guides/best-llm-observability-tools')}
              className="hover:text-(--px-orange) text-fp-ink2 underline decoration-fp-line2 underline-offset-4"
            >
              {t.rankedLink}
            </Link>
          </>
        )}
      </p>
    </Block>
  )
}

export default function ComparisonPage({
  competitor,
  locale = 'en',
}: {
  competitor: Competitor
  locale?: Locale
}) {
  const c = locale === 'zh' ? COMPARE_ZH : COMPARE
  const t = c.page
  const others = competitorsIn(locale).filter((o) => o.slug !== competitor.slug)
  const faq = compareFaq(competitor, locale).map((f) => ({ q: f.question, a: f.answer }))

  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <ArticleBar
        back={{ href: localePath(locale, '/compare'), label: t.back }}
        icon={<GitCompare aria-hidden />}
        section={c.header.title}
      >
        <span>
          {t.updated}{' '}
          <time dateTime={COMPARE_UPDATED}>{formatDateIn(locale, COMPARE_UPDATED)}</time>
        </span>
        <BarDot />
        <span>{t.license}</span>
      </ArticleBar>

      <CompareHero
        id="vs-title"
        title={t.vs(competitor.name)}
        pixel={t.pixel}
        sub={competitor.heroSubheadline}
        locale={locale}
      >
        <Button href={GET_STARTED_URL} external size="lg" className="w-52">
          {t.start}
        </Button>
        <Button
          href={siteMetadata.siteRepo}
          external
          variant="outline"
          size="lg"
          className="w-52 text-fp-ink"
        >
          <Github className="size-4" /> {t.github}
        </Button>
      </CompareHero>

      <Frame>
        <Block className={GAP} labelledBy="glance">
          <Glance competitor={competitor} t={t} />
        </Block>

        <Block className={GAP} labelledBy="features">
          <FeatureTable competitor={competitor} t={t} />
        </Block>

        <Alternatives competitor={competitor} locale={locale} t={t} />

        <Block className={GAP} labelledBy="compare-faq">
          <SectionHead id="compare-faq" title={t.faqTitle(competitor.name)} />
          <FaqGrid items={faq} locale={locale} className="mt-4" />
        </Block>

        <Block className={GAP} labelledBy="more-compare">
          <SectionHead id="more-compare" title={t.more} />
          <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <CardLink
                key={o.slug}
                href={localePath(locale, `/compare/${o.slug}`)}
                className="group flex items-center justify-between gap-3 bg-fp-bg px-6 py-5 text-[15px] text-fp-ink transition-colors hover:bg-fp-surface"
              >
                {t.vs(o.name)}
                <ArrowRightIcon className="group-hover:text-(--px-orange) size-4 shrink-0 text-fp-ink3 transition-transform duration-200 group-hover:translate-x-1" />
              </CardLink>
            ))}
            {Array.from({ length: (4 - (others.length % 4)) % 4 }, (_, i) => (
              <div key={i} aria-hidden="true" className="hidden bg-fp-bg lg:block" />
            ))}
          </TileGrid>
        </Block>

        <Block closed label={ui(locale).waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
