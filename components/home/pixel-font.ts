import { Press_Start_2P } from 'next/font/google'

/**
 * The retro headings' pixel type: Press Start 2P, the arcade face (SIL Open Font
 * License), downloaded at build time and served from this site, Latin only:
 * one small file.
 */
export const pixelFont = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  // A monospace stand-in sized to the pixel font's 1em cells (css/tailwind.css),
  // so text doesn't move when the font arrives.
  adjustFontFallback: false,
  fallback: ['Pixel Fallback Courier', 'Pixel Fallback Mono', 'monospace'],
})
