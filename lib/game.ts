/* What the rules of the feature pages' games share. */

/** Seconds of play per step: small enough that nothing passes through anything. */
export const STEP = 1 / 120

export const clamp = (v: number, low: number, high: number) => Math.max(low, Math.min(high, v))

/** `from`, moved towards `to` by at most `by`. */
export const toward = (from: number, to: number, by: number) =>
  Math.abs(to - from) <= by ? to : from + Math.sign(to - from) * by

/** Random numbers that are the same every time, for tests. */
export function seeded(seed: number) {
  let s = seed * 7919
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}
