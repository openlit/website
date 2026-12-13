'use client'

import {
  Dialog as DialogPrimitive,
  DialogBackdrop,
  DialogClose,
  DialogContent as DialogContentPrimitive,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog'
import type { ComponentProps } from 'react'
import { cn } from 'lib/utils'

/*
 * Dialog: UI SDK's Dialog (focus trap, Escape, an inert page behind it,
 * and an agent bridge that sees it and its controls). The content renders
 * in the top layer; this clears the browser's own dialog box (margin,
 * padding, border, size limits, the grey ::backdrop) so the class you pass
 * is the whole look. Name every dialog with DialogTitle, and give an
 * icon-only DialogClose an aria-label in the page's language.
 */

function Dialog(props: ComponentProps<typeof DialogPrimitive>) {
  return <DialogPrimitive {...props} />
}

function DialogContent({ className, ...props }: ComponentProps<typeof DialogContentPrimitive>) {
  return (
    <DialogContentPrimitive
      className={cn(
        'm-0 max-h-none max-w-none border-0 bg-transparent p-0 text-inherit backdrop:bg-transparent',
        typeof className === 'string' ? className : undefined
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
}
