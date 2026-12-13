import type { Metadata } from 'next'
import NotFoundContent from '@/components/not-found-content'
import { NOT_FOUND_ZH } from '@/data/not-found.zh'

export const metadata: Metadata = {
  title: NOT_FOUND_ZH.metaTitle,
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return <NotFoundContent locale="zh" />
}
