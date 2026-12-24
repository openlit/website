'use client'

import { useEffect, useRef } from 'react'
import { SpriteG } from '@/components/home/pixel-critters'
import { pixelFont } from '@/components/home/pixel-font'
import { Button } from '@/components/ui/button'
import { DialogClose, DialogDescription } from '@/components/ui/dialog'
import { cn } from 'lib/utils'

const GROUND = 146
/** Confetti: where each piece comes to rest, and its colour. */
const CONFETTI: [number, number, string][] = [
  [34, 42, '#fa7904'],
  [62, 88, '#c6f24e'],
  [88, 26, '#7c8cff'],
  [112, 64, '#ffd166'],
  [140, 34, '#3fbf8f'],
  [168, 14, '#fa7904'],
  [196, 40, '#7c8cff'],
  [226, 18, '#c6f24e'],
  [252, 34, '#ffd166'],
  [282, 12, '#3fbf8f'],
  [306, 46, '#fa7904'],
  [334, 24, '#c6f24e'],
  [358, 62, '#7c8cff'],
  [384, 30, '#fa7904'],
  [410, 74, '#ffd166'],
  [436, 38, '#3fbf8f'],
]

/**
 * Signed up: the home page's river bank in the pop-up, its otter hopping with
 * the flag between a bot and the gift. Under reduced motion it stands still.
 */
export function WaitlistSuccess({
  title,
  body,
  close,
  pixel,
}: {
  title: string
  body: string
  close: string
  /** The pixel font has Latin letters only. */
  pixel: boolean
}) {
  // The button that was pressed is gone: the keyboard carries on from Close.
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => closeRef.current?.focus(), [])
  return (
    <div className="text-center">
      <svg
        viewBox="0 0 480 170"
        aria-hidden="true"
        shapeRendering="crispEdges"
        className="block w-full rounded-t-xl border-b border-shell-border"
      >
        <path
          d="M0 146V122H40V110H80V98H130V110H170V122H290V106H330V90H400V106H440V118H480V146Z"
          fill="var(--rv-far)"
        />
        <rect y={GROUND} width={480} height={24} fill="var(--rv-soil)" />
        <rect y={GROUND} width={480} height={6} fill="#6f8f1f" />
        <rect y={GROUND} width={480} height={3} fill="#a8cf3a" />
        {CONFETTI.map(([x, y, fill], i) => (
          <rect
            key={x}
            x={x}
            y={y}
            width={7}
            height={7}
            fill={fill}
            className="wl-confetti"
            style={{ animationDelay: `${(i * 7) % 16}0ms` }}
          />
        ))}
        <g className="rv-hop" style={{ animationIterationCount: 2, animationDelay: '250ms' }}>
          <SpriteG name="bot" x={140} y={GROUND} px={4} />
        </g>
        <g className="rv-hop" style={{ animationIterationCount: 4 }}>
          <SpriteG name="flag" x={240} y={GROUND} px={5} />
        </g>
        <g className="rv-pop">
          <SpriteG name="gift" x={340} y={GROUND} px={4} />
        </g>
      </svg>
      <div role="status" className="flex flex-col items-center gap-3 px-4 pt-6 sm:px-6">
        <h3
          className={cn(
            'pixel-shadow',
            pixel
              ? `${pixelFont.className} text-[13px] uppercase leading-snug sm:text-[17px]`
              : 'text-xl font-bold'
          )}
        >
          {title}
        </h3>
        <DialogDescription className="text-sm text-shell-muted-fg">{body}</DialogDescription>
      </div>
      <div className="p-4 pt-5 sm:p-6 sm:pt-5">
        <DialogClose
          ref={closeRef}
          render={<Button variant="outline" />}
          className="max-sm:h-11 max-sm:w-full"
        >
          {close}
        </DialogClose>
      </div>
    </div>
  )
}
