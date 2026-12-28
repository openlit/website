'use client'

import { Field, FieldControl, FieldError, FieldLabel } from '@ui-sdk/react/field'
import type { ComponentProps, ReactNode } from 'react'

/*
 * A labelled text input on UI SDK's Field: the label, the input and its
 * message are tied together for screen readers and agents. The browser does
 * the checking; `missing` and `mismatch` are what it says.
 */

// 16px on phones, or iOS zooms the page in on focus.
const INPUT =
  'h-11 w-full rounded-md border border-shell-border bg-transparent px-3 text-base text-shell-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-shell-muted-fg focus-visible:border-shell-ring focus-visible:ring-[3px] focus-visible:ring-shell-ring/40 data-invalid:border-red-500/70 sm:h-9 sm:text-sm'

/** How an error reads, in a field or under a form. */
export const errorClass = 'text-[13px] text-red-600 dark:text-red-300'

export function TextField({
  name,
  label,
  missing,
  mismatch,
  ...input
}: Omit<ComponentProps<typeof FieldControl>, 'className' | 'name'> & {
  name: string
  label: ReactNode
  /** Shown when a required field is empty. */
  missing?: string
  /** Shown when the text isn't an email. */
  mismatch?: string
}) {
  return (
    <Field name={name} className="flex flex-col gap-1.5">
      <FieldLabel className="text-sm font-medium text-shell-fg">{label}</FieldLabel>
      <FieldControl className={INPUT} {...input} />
      {missing ? (
        <FieldError match="valueMissing" className={errorClass}>
          {missing}
        </FieldError>
      ) : null}
      {mismatch ? (
        <FieldError match="typeMismatch" className={errorClass}>
          {mismatch}
        </FieldError>
      ) : null}
    </Field>
  )
}

/** A field people never see or reach; bots fill it in, and the server drops them. */
export function Honeypot({ name }: { name: string }) {
  return (
    <Field name={name} aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0">
      <FieldControl tabIndex={-1} autoComplete="off" />
    </Field>
  )
}
