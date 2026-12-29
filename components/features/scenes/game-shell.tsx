'use client'

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAway, type bestScore } from '@/components/home/game-kit'
import { GameShare } from '@/components/home/game-share'
import { pixelFont } from '@/components/home/pixel-font'
import { hasPixelFont, type Locale } from 'lib/i18n/config'
import { numbers } from 'lib/i18n/numbers'
import { words } from 'lib/i18n/words'
import type { GameName } from 'lib/score'
import en from '@/locales/en/ui/game'
import { cn } from 'lib/utils'

/*
 * What the feature pages' games look like round their canvas: the score and
 * the way out, the news and hints at the bottom, and the pause and end
 * screens, all real text and buttons over the picture.
 */

export const GAME = words('game', en)

/** A press this soon after losing is still playing, not "play again". */
const AGAIN_AFTER_MS = 600

/** Words over the ground at the bottom: on the page's own colour, or the day's brown earth hides them. */
const NOTE =
  'pointer-events-none absolute bottom-1 left-1/2 flex w-max max-w-[calc(100%-1rem)] -translate-x-1/2 flex-col items-center gap-1 rounded-sm bg-shell-bg/85 px-2 py-1 text-center sm:px-3 sm:py-1.5 sm:bottom-4 sm:gap-2'

type Phase = 'run' | 'paused' | 'over'

/** A game's run, pause and end, and the readouts its loop writes to. `restart` sets up a new game. */
export function useGame(store: ReturnType<typeof bestScore>, restart: () => void) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const savedEl = useRef<HTMLSpanElement>(null)
  const multEl = useRef<HTMLSpanElement>(null)
  const countEl = useRef<HTMLSpanElement>(null)
  const newsEl = useRef<HTMLDivElement>(null)
  const waveEl = useRef<HTMLParagraphElement>(null)
  const tipEl = useRef<HTMLParagraphElement>(null)
  const overAt = useRef(0)
  const [phase, setPhase] = useState<Phase>('run')
  const [best, setBest] = useState(store.read)
  const [end, setEnd] = useState({ saved: 0, wave: 1, record: false })
  const [moved, setMoved] = useState(false)

  useEffect(() => box.current?.focus({ preventScroll: true }), [])

  const finish = useCallback(
    (saved: number, wave: number) => {
      overAt.current = performance.now()
      const before = store.read()
      const top = Math.max(before, saved)
      store.save(top)
      setBest((b) => Math.max(b, top))
      setEnd({ saved, wave, record: before > 0 && saved > before })
      setPhase('over')
    },
    [store]
  )
  /** Starts again when it's over, carries on when it's paused. */
  const act = useCallback(() => {
    if (phase === 'run') return
    if (phase === 'over') {
      if (performance.now() - overAt.current < AGAIN_AFTER_MS) return
      restart()
    }
    setPhase('run')
  }, [phase, restart])
  const pause = useCallback(() => setPhase((p) => (p === 'run' ? 'paused' : p)), [])
  const seen = useAway(box, pause)

  return {
    ...{ box, canvas, savedEl, multEl, countEl, newsEl, waveEl, tipEl },
    ...{ phase, best, end, moved, setMoved, finish, act, seen },
  }
}

export function GameShell({
  name,
  game,
  locale,
  t,
  count,
  canvasClass,
  onAim,
  onRelease,
  onExit,
}: {
  name: GameName
  game: ReturnType<typeof useGame>
  locale: Locale
  /** The game's own words. */
  t: {
    name: string
    hint: string
    hintTouch: string
    goal: string
    over: string
  }
  /** What the number at the start of the top row counts, if the game has one. */
  count?: ReactNode
  canvasClass: string
  /** The pointer pressed, or moved while playing. */
  onAim: (e: PointerEvent<HTMLCanvasElement>) => void
  onRelease?: (e: PointerEvent<HTMLCanvasElement>) => void
  onExit: () => void
}) {
  const { box, canvas, savedEl, multEl, countEl, newsEl, waveEl, tipEl } = game
  const { phase, best, end, moved, act } = game
  const g = GAME[locale]
  const fmt = numbers(locale)
  const pixel = hasPixelFont(locale) ? pixelFont.className : 'font-bold'
  return (
    <div
      ref={box}
      role="application"
      aria-label={t.name}
      tabIndex={-1}
      className="absolute inset-0 select-none text-shell-fg outline-none"
    >
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={cn(
          'absolute inset-0 h-full w-full transition-opacity duration-200 motion-reduce:transition-none',
          canvasClass,
          // Behind the words when it stops.
          phase !== 'run' && 'opacity-35'
        )}
        onPointerDown={(e) => {
          if (e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          act()
          onAim(e)
        }}
        onPointerMove={(e) => {
          if (phase === 'run') onAim(e)
        }}
        onPointerUp={onRelease}
        onPointerCancel={onRelease}
      />
      <div className="pointer-events-none absolute inset-x-3 top-1 flex items-start gap-3 sm:inset-x-6 sm:top-3">
        {count ? (
          <p className="bg-shell-bg/85 -m-1.5 flex items-baseline gap-1.5 p-1.5 sm:flex-col">
            <span
              ref={countEl}
              className={cn(pixel, 'text-[14px] leading-none transition-colors sm:text-[22px]')}
            />
            {count}
          </p>
        ) : null}
        <div className="ms-auto flex items-start gap-3 sm:gap-4">
          {/* One line on phones, where the picture comes right up under it. */}
          <p className="bg-shell-bg/85 -m-1.5 flex flex-row-reverse items-baseline gap-1.5 p-1.5 sm:flex-col sm:items-end">
            <span className="flex items-baseline gap-2" dir="ltr">
              <span
                ref={multEl}
                className={cn(pixel, 'text-(--px-orange) text-[11px] sm:text-[15px]')}
              />
              <span
                ref={savedEl}
                className={cn(pixel, 'text-[14px] leading-none sm:text-[22px]')}
              />
            </span>
            <span className="text-[11px] leading-none text-shell-muted-fg sm:text-[13px]">
              {g.saved}
              {best ? (
                <span className="max-sm:hidden">{` · ${g.best} ${fmt.usd(best)}`}</span>
              ) : null}
            </span>
          </p>
          <Button
            variant="outline"
            size="icon"
            aria-label={g.exit}
            onClick={onExit}
            className="pointer-events-auto bg-shell-bg"
          >
            <XIcon />
          </Button>
        </div>
      </div>
      <div
        ref={newsEl}
        className={cn(
          NOTE,
          'opacity-0 transition-opacity duration-200 motion-reduce:transition-none',
          (phase !== 'run' || !moved) && 'hidden'
        )}
      >
        <p ref={waveEl} className={cn(pixel, 'text-[11px] leading-normal sm:text-[16px]')} />
        <p ref={tipEl} className="text-[13px] font-medium leading-snug sm:text-[16px]" />
      </div>
      {phase === 'run' && !moved ? (
        <div className={cn(NOTE, 'sm:bottom-3')}>
          <p className={cn(pixel, 'text-[10px] leading-normal sm:text-[13px]')}>
            <span className="pointer-coarse:hidden">{t.hint}</span>
            <span className="pointer-fine:hidden">{t.hintTouch}</span>
          </p>
          <p className="max-w-xl text-balance text-[12px] leading-snug text-shell-muted-fg sm:text-[14px]">
            {t.goal}
          </p>
        </div>
      ) : null}
      {phase !== 'run' ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center sm:gap-4">
          <p className={cn(pixel, 'text-[13px] leading-none sm:text-[22px]')}>
            {phase === 'over' ? t.over : g.paused}
          </p>
          {phase === 'over' ? (
            <p role="status" className="text-[13px] leading-none sm:text-[15px]">
              {fmt.usd(end.saved)} {g.saved} · {g.wave} {fmt.int(end.wave)}
              {end.record ? (
                <span className="text-(--px-orange) font-medium"> · {g.record}</span>
              ) : null}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-2 px-3">
            <Button
              className="pointer-events-auto"
              onClick={() => {
                act()
                box.current?.focus({ preventScroll: true })
              }}
            >
              {phase === 'over' ? g.again : g.resume}
            </Button>
            {phase === 'over' ? <GameShare game={name} score={end.saved} locale={locale} /> : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
