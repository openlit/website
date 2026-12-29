import type { Metadata } from 'next'
import NotFoundContent from '@/components/not-found-content'
import { NOT_FOUND } from '@/data/not-found'

// For paths that aren't a language (/nope); [...notFound] titles the others.
export const metadata: Metadata = {
  title: { absolute: NOT_FOUND.metaTitle },
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return <NotFoundContent />
}
