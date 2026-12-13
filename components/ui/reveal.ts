import type { CSSProperties } from 'react'

/*
 * Scroll reveal for marketing pages: an element marked with reveal(i) rises
 * into place the first time it scrolls into view, i steps of a short stagger
 * after its group starts. Once only; never again on scroll-back.
 *
 * Content is in the server HTML and visible until this runs: the hidden
 * state applies only under html[data-reveal], which the observer sets after
 * it has marked whatever is already on screen as shown. No JavaScript, a
 * crawler, print, or an agent reading the DOM all see every word.
 * Styles: [data-reveal] in css/tailwind.css (with reduced motion).
 */

/** Props that make an element reveal on scroll; `i` is its place in the group's stagger. */
export function reveal(i = 0): { 'data-reveal': ''; style: CSSProperties } {
  return { 'data-reveal': '', style: { '--i': i } as CSSProperties }
}
