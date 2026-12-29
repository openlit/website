import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { words } from 'lib/i18n/words'
import en from '@/locales/en/ui/trusted-retro'
import { pixelFont } from './pixel-font'

/**
 * "Trusted by teams at": the customer logos on a retro scoreboard. The board and
 * the heading are retro; the logos are the companies' own, kept smooth, in one
 * light tone so all read on the dark board (public/static/images/trusted-by/mono,
 * made at 2x from the full-colour files beside it). Two rows scroll opposite
 * ways; hovering the board holds them.
 */
type Logo = { n: number; name: string; w: number; h: number }

const LOGOS: Logo[] = [
  { n: 1, name: 'Judgment Labs', w: 154, h: 19 },
  { n: 2, name: 'Microsoft', w: 117, h: 25 },
  { n: 3, name: 'CUGA', w: 90, h: 33 },
  { n: 4, name: 'Trail of Bits', w: 60, h: 36 },
  { n: 5, name: 'Deutsche Bank', w: 127, h: 23 },
  { n: 6, name: 'Skyhigh Security', w: 96, h: 30 },
  { n: 7, name: 'TELUS Digital', w: 133, h: 21 },
  { n: 8, name: 'BigTapp', w: 58, h: 36 },
  { n: 9, name: 'Backbase', w: 130, h: 22 },
  { n: 10, name: 'Expedia Group', w: 97, h: 31 },
  { n: 11, name: 'Mara', w: 116, h: 25 },
  { n: 12, name: 'Delivery Hero', w: 137, h: 22 },
  { n: 13, name: 'Lineate', w: 108, h: 27 },
  { n: 14, name: 'MiniMax', w: 99, h: 29 },
  { n: 15, name: 'City of Westminster', w: 90, h: 33 },
  { n: 16, name: 'Addi', w: 87, h: 33 },
  { n: 17, name: 'Verisk', w: 97, h: 29 },
  { n: 18, name: 'Porter', w: 131, h: 23 },
  { n: 19, name: 'Wissen', w: 139, h: 21 },
  { n: 20, name: 'Johns Hopkins Applied Physics Laboratory', w: 123, h: 23 },
  { n: 21, name: 'Elastic', w: 94, h: 30 },
  { n: 22, name: 'Grafana', w: 89, h: 32 },
  { n: 23, name: 'middleware', w: 144, h: 20 },
  { n: 24, name: 'Amazon Bedrock', w: 138, h: 22 },
  { n: 25, name: 'LTM', w: 107, h: 28 },
  { n: 26, name: 'Bayer', w: 36, h: 36 },
]

/** Shown at 70% of the size each logo was made for (its file is 2x that). */
const SCALE = 0.7

function Row({ logos, reverse, seconds }: { logos: Logo[]; reverse?: boolean; seconds: number }) {
  // Twice over, so the loop (translate -50%) has no seam.
  const track = [...logos, ...logos]
  return (
    <div className="tb-row overflow-hidden">
      <ul
        className="animate-marquee flex w-max items-center gap-[clamp(1.75rem,3.5cqi,3rem)] px-[clamp(1.125rem,2.5cqi,2rem)]"
        style={{
          animationDuration: `${seconds}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {track.map((l, i) => (
          <li key={i} className="flex h-11 shrink-0 items-center" aria-hidden={i >= logos.length}>
            {/* eslint-disable-next-line @next/next/no-img-element -- small prepared WebPs, already 2x */}
            <img
              src={`/static/images/trusted-by/mono/${l.n}.webp`}
              alt={i < logos.length ? l.name : ''}
              width={Math.round(l.w * SCALE)}
              height={Math.round(l.h * SCALE)}
              loading="lazy"
              decoding="async"
              className="tb-logo max-sm:origin-left max-sm:scale-[0.85]"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

const COPY = words('trusted-retro', en)

export default function TrustedRetro({ locale = 'en' }: { locale?: Locale }) {
  const half = Math.ceil(LOGOS.length / 2)
  return (
    <section
      aria-labelledby="trusted-title"
      className="cv-px border-b border-fp-line py-[clamp(2.5rem,5cqi,4.5rem)]"
    >
      <div className="mx-auto max-w-[1400px]">
        <h2
          id="trusted-title"
          className={`${hasPixelFont(locale) ? pixelFont.className : 'font-bold'} pixel-shadow text-center text-[clamp(0.875rem,1.6cqi,1.25rem)] uppercase leading-none tracking-normal text-fp-ink`}
        >
          {COPY[locale].title}
        </h2>
        <div className="tb-board marquee-track mt-[clamp(1.5rem,3cqi,2.5rem)]" data-loop>
          <Row logos={LOGOS.slice(0, half)} seconds={70} />
          <div className="tb-rule" aria-hidden="true" />
          <Row logos={LOGOS.slice(half)} reverse seconds={80} />
        </div>
      </div>
    </section>
  )
}
