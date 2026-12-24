/**
 * Drawings, the monitor and canvases stay left to right (css/tailwind.css), so
 * a line there that mixes Arabic or Urdu with a Latin name, starts with a
 * figure or ends in "!" would read in the wrong order. This isolates it as
 * right to left. Only for words drawn in scenes: page text has dir="rtl".
 */
export const rtl = (s: string) => `\u2067${s}\u2069`
