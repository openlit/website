'use client'

import { useRef, useState, type FormEvent } from 'react'
import { CloudIcon } from 'lucide-react'
import { Field, FieldControl, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { FlowOverlay } from '@/components/ui/flow-overlay'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/components/i18n/locale'
import { WAITLIST, WAITLIST_INBOX } from 'lib/i18n/waitlist'
import { cn } from 'lib/utils'
import { WaitlistSuccess } from './waitlist-success'

/*
 * The waitlist form: name, email and an optional company, posted to /api/waitlist, which emails
 * them to contact@openlit.io. The browser checks the fields (required,
 * type=email) and UI SDK's Field shows its message under each one.
 */

type State = 'idle' | 'sending' | 'done' | 'failed'

// 16px on phones, or iOS zooms the page in on focus.
const INPUT =
  'h-11 w-full rounded-md border border-shell-border bg-transparent px-3 text-base text-shell-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-shell-muted-fg focus-visible:border-shell-ring focus-visible:ring-[3px] focus-visible:ring-shell-ring/40 data-invalid:border-red-500/70 sm:h-9 sm:text-sm'
const LABEL = 'text-sm font-medium text-shell-fg'
const ERROR = 'text-[13px] text-red-600 dark:text-red-300'

export default function WaitlistDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const locale = useLocale()
  const m = WAITLIST[locale]
  const nameRef = useRef<HTMLInputElement>(null)
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity() || state === 'sending') return
    const data = new FormData(form)
    const email = String(data.get('email') ?? '').trim()
    setState('sending')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email,
          company: data.get('company'),
          website: data.get('website'),
          locale,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('done')
    } catch {
      setState('failed')
    }
  }

  const done = state === 'done'
  return (
    <FlowOverlay
      open={open}
      onOpenChange={onOpenChange}
      title={m.flow}
      heading={
        done ? undefined : { icon: <CloudIcon aria-hidden />, title: m.title, description: m.body }
      }
      closeLabel={m.close}
      initialFocus={() => nameRef.current}
    >
      {done ? (
        <WaitlistSuccess
          title={m.doneTitle}
          body={m.doneBody}
          close={m.close}
          pixel={locale === 'en'}
        />
      ) : (
        <form noValidate onSubmit={submit} className="relative flex flex-col gap-5 p-4 sm:p-6">
          <fieldset disabled={state === 'sending'} className="flex flex-col gap-4">
            <Field name="name" className="flex flex-col gap-1.5">
              <FieldLabel className={LABEL}>{m.name}</FieldLabel>
              <FieldControl
                ref={nameRef}
                required
                maxLength={100}
                autoComplete="name"
                placeholder={m.namePlaceholder}
                className={INPUT}
              />
              <FieldError match="valueMissing" className={ERROR}>
                {m.needName}
              </FieldError>
            </Field>
            <Field name="email" className="flex flex-col gap-1.5">
              <FieldLabel className={LABEL}>{m.email}</FieldLabel>
              <FieldControl
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
                placeholder={m.emailPlaceholder}
                className={INPUT}
              />
              <FieldError match="valueMissing" className={ERROR}>
                {m.needEmail}
              </FieldError>
              <FieldError match="typeMismatch" className={ERROR}>
                {m.badEmail}
              </FieldError>
            </Field>
            <Field name="company" className="flex flex-col gap-1.5">
              <FieldLabel className={LABEL}>
                {m.company} <span className="font-normal text-shell-muted-fg">{m.optional}</span>
              </FieldLabel>
              <FieldControl maxLength={120} autoComplete="organization" className={INPUT} />
            </Field>
            {/* Bots fill this in; people never see it. */}
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] size-px opacity-0"
            />
          </fieldset>
          {state === 'failed' ? (
            <p role="alert" className={cn(ERROR, 'leading-relaxed')}>
              {m.failed}{' '}
              <a href={`mailto:${WAITLIST_INBOX}`} className="underline underline-offset-2">
                {WAITLIST_INBOX}
              </a>
            </p>
          ) : null}
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={state === 'sending'}
              data-agent-confirm={m.confirm}
              className={cn('max-sm:h-11 max-sm:w-full', state === 'sending' && 'cursor-progress')}
            >
              {state === 'sending' ? m.sending : m.submit}
            </Button>
          </div>
        </form>
      )}
    </FlowOverlay>
  )
}
