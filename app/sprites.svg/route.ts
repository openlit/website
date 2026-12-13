import { spriteSheet } from '@/components/home/pixel-critters'

// Every pixel sprite, once, as <symbol>s: see spriteSheet. Built at build time
// and cached hard; the URL carries a version, so a changed sprite gets a new one.
export const dynamic = 'force-static'

export function GET() {
  return new Response(spriteSheet(), {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
