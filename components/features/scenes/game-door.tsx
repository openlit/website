'use client'

import { useCallback, useRef, useState, type RefObject } from 'react'
import { ButtonBase } from '@/components/ui/button'
import type { Frame } from './kit'

/*
 * The way from a hero scene into its game: a part of the picture that's a
 * button. The game's code is fetched when someone heads for it, never with
 * the page; the scene stays until it's here, and if it can't be fetched
 * nothing changes. Leaving gives the focus back to the door.
 */

type Doorway = {
  playing: boolean
  /** Someone is heading for it: the sign says what it does. */
  near: boolean
  setNear: (near: boolean) => void
  ref: RefObject<HTMLButtonElement | null>
  come: () => void
  play: () => void
  leave: () => void
}

/** `load` fetches the game; `onPlay` runs as it opens. */
export function useDoor(load: () => Promise<unknown>, onPlay: () => void): Doorway {
  const ref = useRef<HTMLButtonElement>(null)
  const [near, setNear] = useState(false)
  const [playing, setPlaying] = useState(false)
  const leave = useCallback(() => {
    setPlaying(false)
    setNear(false)
    requestAnimationFrame(() => ref.current?.focus({ preventScroll: true }))
  }, [])
  const come = () => {
    setNear(true)
    load().catch(() => {})
  }
  const play = () => {
    load().then(
      () => {
        onPlay()
        setPlaying(true)
      },
      () => {}
    )
  }
  return { playing, near, setNear, ref, come, play, leave }
}

/** The door itself, over the part of the scene at `at` (its units), as far as the frame shows it. */
export function Door({
  way: { ref, setNear, come, play },
  label,
  frame,
  at,
}: {
  way: Doorway
  label: string
  frame: Frame
  at: Frame
}) {
  const x0 = Math.max(at.x, frame.x)
  const x1 = Math.min(at.x + at.w, frame.x + frame.w)
  return (
    <ButtonBase
      ref={ref}
      aria-label={label}
      onClick={play}
      onPointerEnter={come}
      onPointerLeave={() => setNear(false)}
      onFocus={come}
      onBlur={() => setNear(false)}
      className="focus-visible:ring-3 absolute cursor-pointer rounded-sm outline-none focus-visible:ring-[#fa7904]"
      style={{
        left: `${((x0 - frame.x) / frame.w) * 100}%`,
        top: `${((at.y - frame.y) / frame.h) * 100}%`,
        width: `${((x1 - x0) / frame.w) * 100}%`,
        height: `${(at.h / frame.h) * 100}%`,
      }}
    />
  )
}
