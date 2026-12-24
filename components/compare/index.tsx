import { ArrowRightIcon } from 'lucide-react'
import { CardLink } from '@/components/ui/card-link'
import { Block, Frame, SectionHead } from '@/components/ui/section'
import { stepNumber, Tile, TileGrid, TileTitle } from '@/components/ui/tiles'
import CfCta from '@/components/home/cf-cta'
import { competitorsIn } from '@/data/comparisons'
import { COMPARE } from '@/data/compare'
import { pageWords } from 'lib/i18n/words'
import { localePath, type Locale } from 'lib/i18n/config'
import { ui } from 'lib/i18n/ui'
import { CompareHero } from './compare-parts'

/*
 * /compare, in the home page's look: the hero, then every comparison as a
 * hairline tile, then why teams
 * pick OpenLIT, then the waitlist.
 */
export default function CompareIndex({ locale = 'en' }: { locale?: Locale }) {
  const c = pageWords(locale, 'compare', { COMPARE }).COMPARE
  const t = c.index
  const competitors = competitorsIn(locale)
  const fill = (3 - (competitors.length % 3)) % 3

  return (
    <div className="cv bg-fp-bg text-fp-ink">
      <CompareHero
        id="compare-title"
        title={`${t.title.before}${t.title.marked}${t.title.after}`}
        pixel={t.pixel}
        sub={t.sub}
        locale={locale}
        long
      />

      <Frame>
        <Block className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="all-comparisons">
          <SectionHead id="all-comparisons" title={t.detailed} sub={t.detailedSub} />
          <TileGrid as="div" className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {competitors.map((comp) => (
              <CardLink
                key={comp.slug}
                href={localePath(locale, `/compare/${comp.slug}`)}
                className="group flex flex-col bg-fp-bg p-6 transition-colors hover:bg-fp-surface sm:p-8"
              >
                <h3 className="flex items-start gap-2 text-[19px] font-medium leading-snug text-fp-ink">
                  <span className="text-balance">{c.page.vs(comp.name)}</span>
                </h3>
                <span className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-fp-ink2">
                  {comp.description}
                </span>
                <span className="text-(--px-orange) mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium">
                  {t.seeFull}
                  <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>
              </CardLink>
            ))}
            {Array.from({ length: fill }, (_, i) => (
              <div key={i} aria-hidden="true" className="hidden bg-fp-bg lg:block" />
            ))}
          </TileGrid>
        </Block>

        <Block className="pt-[clamp(3rem,6cqi,5rem)]" labelledBy="why-openlit">
          <SectionHead id="why-openlit" title={t.whyTitle} sub={t.definition} />
          <TileGrid className="mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {t.strengths.map((s, i) => (
              <Tile key={s}>
                <TileTitle mark={stepNumber(i + 1)} className="leading-snug">
                  {s}
                </TileTitle>
              </Tile>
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
