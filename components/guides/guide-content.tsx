import Link from 'next/link'
import { ListOrderedIcon } from 'lucide-react'
import { CardLink } from '@/components/ui/card-link'
import type { BestGuide } from 'data/best-guides'
import { bestGuidesIn, getBestGuide } from 'data/best-guides'
import { GUIDES } from '@/data/guides'
import { pageWords } from 'lib/i18n/words'
import { hasPixelFont, localePath, type Locale } from 'lib/i18n/config'
import { formatDateIn } from 'lib/i18n/dates'
import { cell, Table, TableBody, TableHeadRow } from '@/components/ui/table'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { TileGrid } from '@/components/ui/tiles'
import { Badge } from '@/components/ui/badge'
import { ListSearchStatus } from '@/components/ui/list-search'
import { ArticleBar, BarDot } from '@/components/shell/article-bar'
import { NightSky } from '@/components/home/river-scene'
import { pixelFont } from '@/components/home/pixel-font'
import CfCta from '@/components/home/cf-cta'
import { ui } from 'lib/i18n/ui'

/*
 * /guides and /guides/<slug>, in the blog's look: the home page's blocks and
 * hairline tiles for the list, and a pinned article bar over each guide.
 */

const H2 = 'text-2xl font-medium tracking-tight text-fp-ink'
const BODY = 'text-[16px] leading-relaxed text-fp-ink2'
const LINK = 'underline decoration-fp-line2 underline-offset-4 hover:text-(--px-orange)'

const copy = (locale: Locale) => pageWords(locale, 'guides', { GUIDES }).GUIDES

function toolAnchor(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function GuideCard({ guide, locale }: { guide: BestGuide; locale: Locale }) {
  const t = copy(locale).index
  return (
    <CardLink
      href={localePath(locale, `/guides/${guide.slug}`)}
      search={[guide.title, guide.name, guide.description, ...guide.keywords].join(' ')}
      category="buyer"
      className="group flex flex-col bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8"
    >
      <span className="flex size-9 items-center justify-center rounded-[4px] bg-[#fa7904] text-[#120c08] [&_svg]:size-4">
        <ListOrderedIcon aria-hidden />
      </span>
      <h3 className="mt-5 text-balance text-[17px] font-medium leading-snug text-fp-ink">
        {guide.title}
      </h3>
      <span className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-fp-ink2">
        {guide.description}
      </span>
      <span className="mt-auto flex flex-wrap items-center gap-2 pt-6 text-[13px] text-fp-ink3">
        <Badge className="text-[11px]">{t.tools(guide.tools.length)}</Badge>
        <span>
          {t.updated} <time dateTime={guide.updated}>{formatDateIn(locale, guide.updated)}</time>
        </span>
      </span>
    </CardLink>
  )
}

export function GuidesIndexContent({ locale = 'en' }: { locale?: Locale }) {
  const t = copy(locale).index
  const guides = bestGuidesIn(locale)
  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <section
        aria-labelledby="guides-title"
        className="relative isolate overflow-hidden bg-fp-bg pb-[clamp(3rem,6cqi,5rem)] text-fp-ink"
      >
        <NightSky />
        <div className="cv-px mx-auto flex w-full max-w-[1400px] flex-col items-center pt-[clamp(2rem,4.5cqi,4rem)] text-center">
          <h1
            id="guides-title"
            className="cv-h1 fp-rise text-[clamp(1.375rem,7.2cqi,2.5rem)]! sm:text-[clamp(2.25rem,4.3cqi,4rem)]!"
          >
            <span className="block text-balance">{t.h1}</span>{' '}
            <span
              className={`${hasPixelFont(locale) ? `${pixelFont.className} [word-spacing:-0.4em]` : 'font-bold'} pixel-shadow mt-[0.35em] block whitespace-nowrap text-[0.92em] uppercase leading-none tracking-normal`}
            >
              {t.pixel}
            </span>
          </h1>
          <p
            className="fp-rise mt-5 max-w-[40rem] text-pretty text-[15px] leading-relaxed text-fp-ink2 sm:text-[17px]"
            style={{ animationDelay: '60ms' }}
          >
            {t.sub}
          </p>
        </div>
      </section>

      <Frame>
        <div id="guide-list">
          <ListSearchStatus scope="guide-list" />
          <div data-search-group>
            <Block className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="all-guides">
              <SectionHead id="all-guides" title={t.allGuides} />
              <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
                {guides.map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} locale={locale} />
                ))}
                {Array.from({ length: (3 - (guides.length % 3)) % 3 }, (_, i) => (
                  <div
                    key={i}
                    aria-hidden="true"
                    data-search-filler
                    className="hidden bg-fp-bg lg:block"
                  />
                ))}
              </TileGrid>
            </Block>
          </div>
          <div data-search-group>
            <Block closed className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="how-to">
              <SectionHead id="how-to" title={t.howTo} />
              <TileGrid as="div" className="mt-10 sm:grid-cols-2">
                {t.howToLinks.map((item) => (
                  <CardLink
                    key={item.href}
                    href={item.href}
                    search={`${item.text} ${item.note}`}
                    category="howto"
                    className="group flex flex-col bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8"
                  >
                    <span className="text-[16px] font-medium text-fp-ink">{item.text}</span>
                    {item.note ? (
                      <span className="mt-1 text-[14px] text-fp-ink3">{item.note.trim()}</span>
                    ) : null}
                  </CardLink>
                ))}
              </TileGrid>
            </Block>
          </div>
        </div>
      </Frame>
    </div>
  )
}

export function GuideContent({ guide, locale = 'en' }: { guide: BestGuide; locale?: Locale }) {
  const t = copy(locale).guide
  const g = copy(locale)
  const related = guide.relatedSlugs
    .map((slug) => getBestGuide(slug, locale))
    .filter(Boolean) as BestGuide[]
  const formatDate = (value: string) => formatDateIn(locale, value)

  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <ArticleBar
        back={{ href: localePath(locale, '/guides'), label: t.back }}
        icon={<ListOrderedIcon aria-hidden />}
        section={g.header.title}
      >
        <span className="font-medium text-shell-fg">{t.by}</span>
        <BarDot />
        <span>
          {t.updated} <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </span>
      </ArticleBar>

      <article className="mx-auto w-full max-w-3xl px-5 pb-16 pt-10 md:pt-14">
        <p
          className={`${pixelFont.className} text-(--px-orange) text-[10px] uppercase leading-none`}
        >
          {t.eyebrow}
        </p>
        <h1 className="mt-4 text-balance text-3xl font-medium tracking-tight text-fp-ink md:text-[2.75rem] md:leading-[1.1]">
          {guide.title}
        </h1>

        <section
          aria-label={t.shortAnswer}
          className="mt-8 border border-fp-line2 border-s-[#fa7904] bg-fp-surface p-5"
        >
          <h2 className="text-[13px] font-medium uppercase tracking-wide text-fp-ink3">
            {t.shortAnswer}
          </h2>
          <p className="mt-2 text-[16px] leading-relaxed text-fp-ink">{guide.shortAnswer}</p>
        </section>

        <div className="mt-8 space-y-4">
          {guide.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className={BODY}>
              {paragraph}
            </p>
          ))}
        </div>

        <section className="mt-12">
          <h2 className={H2}>{t.glance}</h2>
          <ol className="mt-4 list-decimal space-y-2 ps-6 text-fp-ink2 marker:text-fp-ink3">
            {guide.tools.map((tool) => (
              <li key={tool.name}>
                <a
                  href={`#${toolAnchor(tool.name)}`}
                  className="hover:text-(--px-orange) font-medium text-fp-ink"
                >
                  {tool.name}
                </a>
                : {tool.bestFor}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className={H2}>{t.table}</h2>
          <Table caption={t.table} boxed className="mt-4" tableClassName="min-w-[640px]">
            <TableHeadRow
              columns={[t.cols.tool, t.cols.license, t.cols.selfHost, t.cols.pricing]}
            />
            <TableBody>
              {guide.tools.map((tool) => (
                <tr key={tool.name}>
                  <th scope="row" className={`${cell} text-start font-medium text-fp-ink`}>
                    {tool.name}
                  </th>
                  <td className={cell}>{tool.license}</td>
                  <td className={cell}>{tool.selfHost}</td>
                  <td className={cell}>{tool.pricing}</td>
                </tr>
              ))}
            </TableBody>
          </Table>
        </section>

        <section className="mt-12 space-y-12">
          {guide.tools.map((tool, index) => (
            <article
              key={tool.name}
              id={toolAnchor(tool.name)}
              className="scroll-mt-16 border-t border-fp-line pt-8"
            >
              <h2 className={H2}>
                <span className={`${pixelFont.className} text-(--px-orange) me-3 text-[11px]`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                {tool.name}
              </h2>
              <p className="text-(--px-orange) mt-2 text-[14px] font-medium">
                {t.bestFor} {tool.bestFor}
              </p>
              <p className={`mt-3 ${BODY}`}>{tool.summary}</p>
              <div className="mt-5 grid gap-px border border-fp-line bg-fp-line md:grid-cols-2">
                <div className="bg-fp-bg p-5">
                  <h3 className="text-[14px] font-medium text-fp-ink">{t.strengths}</h3>
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-[14px] text-fp-ink2">
                    {tool.strengths.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-fp-bg p-5">
                  <h3 className="text-[14px] font-medium text-fp-ink">{t.limitations}</h3>
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-[14px] text-fp-ink2">
                    {tool.limitations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-[14px] text-fp-ink3">
                {t.license} {tool.license} · {t.selfHost} {tool.selfHost} ·{' '}
                <a href={tool.url} rel="noopener" className={LINK}>
                  {t.website}
                </a>
                {tool.compareSlug ? (
                  <>
                    {' '}
                    ·{' '}
                    <Link
                      href={localePath(locale, `/compare/${tool.compareSlug}`)}
                      className={LINK}
                    >
                      {t.vs(tool.name)}
                    </Link>
                  </>
                ) : null}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-14">
          <h2 className={H2}>{t.howToChoose}</h2>
          <Table caption={t.howToChoose} boxed className="mt-4">
            <TableHeadRow columns={[t.need, t.pick]} />
            <TableBody>
              {guide.howToChoose.map((row) => (
                <tr key={row.need}>
                  <td className={cell}>{row.need}</td>
                  <td className={`${cell} font-medium text-fp-ink`}>{row.pick}</td>
                </tr>
              ))}
            </TableBody>
          </Table>
        </section>

        <section className="mt-14">
          <h2 className={H2}>{t.criteria}</h2>
          <dl className="mt-4 space-y-4">
            {guide.criteria.map((item) => (
              <div key={item.name}>
                <dt className="font-medium text-fp-ink">{item.name}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-fp-ink2">{item.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[14px] text-fp-ink3">
            {t.methodology(formatDate(guide.updated))}
          </p>
        </section>

        <section className="mt-14">
          <h2 className={H2}>{t.faq}</h2>
          <div className="mt-4 divide-y divide-fp-line border-y border-fp-line">
            {guide.faq.map((item) => (
              <div key={item.question} className="py-5">
                <h3 className="text-[16px] font-medium text-fp-ink">{item.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-fp-ink2">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="mb-4 text-lg font-medium text-fp-ink">{t.related}</h2>
          <div className="flex flex-wrap gap-2">
            {[
              ...related.map((item) => ({
                href: localePath(locale, `/guides/${item.slug}`),
                text: item.name,
              })),
              { href: localePath(locale, '/compare'), text: t.allComparisons },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="border border-fp-line2 bg-fp-surface px-3 py-2 text-[14px] text-fp-ink2 transition-colors hover:border-[#fa7904]/60 hover:text-fp-ink"
              >
                {l.text}
              </Link>
            ))}
          </div>
        </section>
      </article>

      <Frame>
        <Block closed label={ui(locale).waitlistBlock}>
          <CfCta locale={locale} />
        </Block>
      </Frame>
    </div>
  )
}
