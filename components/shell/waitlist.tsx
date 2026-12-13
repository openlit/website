'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import dynamic from 'next/dynamic'
import { CloudIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

/*
 * The waitlist: every "Join the waitlist" button opens one dialog with a
 * name and email form (waitlist-dialog.tsx), mounted once in the site shell.
 * The form's code loads when someone heads for a button, not with the page.
 */

type WaitlistContextValue = { openWaitlist: () => void; preloadWaitlist: () => void }

const WaitlistContext = createContext<WaitlistContextValue | null>(null)

const loadDialog = () => import('./waitlist-dialog')
const WaitlistDialog = dynamic(loadDialog, { ssr: false })
const preload = () => void loadDialog()

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const openWaitlist = useCallback(() => setOpen(true), [])
  const value = useMemo(() => ({ openWaitlist, preloadWaitlist: preload }), [openWaitlist])
  return (
    <WaitlistContext.Provider value={value}>
      {children}
      {open ? <WaitlistDialog open={open} onOpenChange={setOpen} /> : null}
    </WaitlistContext.Provider>
  )
}

export function useWaitlist() {
  const context = useContext(WaitlistContext)
  if (!context) throw new Error('useWaitlist must be used within WaitlistProvider')
  return context
}

/** A "Join the waitlist" button: the site's Button, opening the waitlist form. */
export function WaitlistButton({
  children,
  ...props
}: Omit<ComponentProps<typeof Button>, 'href' | 'onClick'> & { children: ReactNode }) {
  const { openWaitlist, preloadWaitlist } = useWaitlist()
  return (
    <Button
      {...props}
      type="button"
      aria-haspopup="dialog"
      onClick={openWaitlist}
      onPointerEnter={preloadWaitlist}
      onFocus={preloadWaitlist}
      onTouchStart={preloadWaitlist}
    >
      <CloudIcon aria-hidden="true" />
      {children}
    </Button>
  )
}
