'use client'

import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog'
import { HERO_LEAD } from 'constants/hero'
import { MarkedWord } from '@/components/common/marker-underline'
import { HarnessCanvas, useHarnessSelection } from './harness-canvas'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const { activeLabel, toggle, setActiveLabel } = useHarnessSelection(null)
  const rootRef = useRef<HTMLDivElement>(null)

  // Pause the hero's looping CSS animations once it scrolls out of view, so
  // they stop costing frames while the visitor reads the rest of the page.
  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) delete node.dataset.offscreen
      else node.dataset.offscreen = ''
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={rootRef} className="relative w-full bg-white dark:bg-stone-950">
      <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-10 pt-10 md:pt-14">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-stone-900 dark:text-stone-50">Same agent,</span>{' '}
            <span className="bg-gradient-to-r from-brandPrimary via-amber-500 to-rose-500 bg-clip-text text-transparent">
              Smaller bill.
            </span>
          </h1>
          <p className="mx-auto mt-5 text-balance text-xl font-semibold tracking-tight text-stone-700 dark:text-stone-200 sm:text-2xl md:text-3xl">
            Open source <MarkedWord className="whitespace-nowrap">Agent Harness</MarkedWord>{' '}
            Engineering Platform
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-black dark:text-white md:text-lg">
            {HERO_LEAD}
          </p>
        </div>

        <div className="relative z-10 mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href="https://docs.openlit.io/latest/openlit/quickstart-ai-observability"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brandPrimary px-6 text-sm font-medium text-white transition hover:bg-primary-700 sm:h-10"
          >
            Documentation
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-3 w-3"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              ></path>
            </svg>
          </a>
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-md border border-stone-200 bg-white px-6 text-sm font-medium text-black transition hover:border-brandPrimary/40 dark:border-stone-700 dark:bg-stone-950 dark:text-white sm:h-10"
              >
                View Demo
              </button>
            </DialogTrigger>
            <DialogContent
              showCloseButton
              className="flex w-[calc(100%-1.5rem)] max-w-4xl items-center justify-center overflow-hidden bg-white p-2 dark:bg-stone-950 sm:p-4"
            >
              <video
                controls
                preload="none"
                className="m-auto max-h-[min(70dvh,32rem)] w-full rounded-md"
                playsInline
              >
                <source src="https://openlit.io/static/images/demo.mp4" type="video/mp4" />
                <track kind="captions" label="English" default />
                Your browser does not support the video tag.
              </video>
            </DialogContent>
          </Dialog>
        </div>

        <div className="relative z-10 mt-10 w-full max-w-5xl">
          <HarnessCanvas
            activeLabel={activeLabel}
            onToggle={toggle}
            onDismiss={() => setActiveLabel(null)}
          />
        </div>
      </section>
    </div>
  )
}
