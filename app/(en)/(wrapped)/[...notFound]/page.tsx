import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NOT_FOUND } from '@/data/not-found'

export const metadata: Metadata = {
  title: { absolute: NOT_FOUND.metaTitle },
  robots: { index: false, follow: true },
}

/** Built once: worker.ts answers every missing page with it (scripts/prebuilt-pages.mjs). */
export function generateStaticParams() {
  return [{ notFound: ['not-found'] }]
}

// Catch-all so unknown URLs render (wrapped)/not-found.tsx inside the site shell.
export default function CatchAllNotFound() {
  notFound()
}
