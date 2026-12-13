import { notFound } from 'next/navigation'

// Catch-all so unknown /zh URLs render zh/not-found.tsx inside the Chinese shell.
export default function CatchAllNotFound() {
  notFound()
}
