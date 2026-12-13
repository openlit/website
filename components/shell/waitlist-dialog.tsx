'use client'

import { useRef, useState, type FormEvent } from 'react'
import { CheckIcon, XIcon } from 'lucide-react'
import { Field, FieldControl, FieldError, FieldLabel } from '@ui-sdk/react/field'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/components/i18n/locale'
import { WAITLIST, WAITLIST_INBOX } from 'lib/i18n/waitlist'
import { cn } from 'lib/utils'

/*
 * The waitlist form: name and email, posted to /api/waitlist, which emails
 * them to contact@openlit.io. The browser checks the fields (required,
 * type=email) and UI SDK's Field shows its message under each one.
 */

type State = 'idle' | 'sending' | 'done' | 'failed'

const INPUT =
  'h-11 w-full rounded-md border border-fp-line2 bg-fp-bg px-3 text-[16px] text-fp-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-fp-ink3 focus-visible:border-[#fa7904] focus-visible:ring-3 focus-visible:ring-[#fa7904]/30 data-invalid:border-red-400/70 sm:text-[15px]'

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
  const [sentTo, setSentTo] = useState('')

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
          website: data.get('website'),
          locale,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setSentTo(email)
      setState('done')
    } catch {
      setState('failed')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        initialFocus={() => nameRef.current}
        className="outline-hidden fixed inset-0 z-50 flex h-dvh w-full items-end justify-center bg-black/60 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-[2px] sm:items-center sm:p-6"
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) onOpenChange(false)
        }}
      >
        <div className="waitlist-box relative w-full max-w-md overflow-hidden border border-fp-line2 bg-fp-surface text-fp-ink shadow-[0_30px_80px_-20px_rgba(250,121,4,0.35)]">
          <div aria-hidden="true" className="h-1 bg-[#fa7904]" />
          <DialogClose
            render={<Button variant="shell" size="icon" />}
            aria-label={m.close}
            className="absolute right-2 top-3"
          >
            <XIcon className="size-4" aria-hidden />
          </DialogClose>

          {state === 'done' ? (
            <div className="flex flex-col items-center px-6 pb-8 pt-10 text-center sm:px-8">
              <span className="flex size-12 items-center justify-center border border-dashed border-[#fa7904]/70 bg-[#fa7904]/10 text-[#fa7904]">
                <CheckIcon className="size-6" aria-hidden />
              </span>
              <DialogTitle className="mt-5 text-xl font-medium tracking-tight">
                {m.doneTitle}
              </DialogTitle>
              <DialogDescription className="mt-2 text-[15px] leading-relaxed text-fp-ink2">
                {m.doneBody(sentTo)}
              </DialogDescription>
              <DialogClose
                render={<Button variant="outline" size="lg" />}
                className="mt-7 w-full text-fp-ink"
              >
                {m.close}
              </DialogClose>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="px-6 pb-6 pt-7 sm:px-8 sm:pb-8">
              <DialogTitle className="pr-8 text-xl font-medium tracking-tight">
                {m.title}
              </DialogTitle>
              <DialogDescription className="mt-2 text-[15px] leading-relaxed text-fp-ink2">
                {m.body}
              </DialogDescription>

              <fieldset disabled={state === 'sending'} className="mt-6 flex flex-col gap-4">
                <Field name="name" className="flex flex-col gap-1.5">
                  <FieldLabel className="text-[13px] font-medium text-fp-ink2">{m.name}</FieldLabel>
                  <FieldControl
                    ref={nameRef}
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder={m.namePlaceholder}
                    className={INPUT}
                  />
                  <FieldError match="valueMissing" className="text-[13px] text-red-300">
                    {m.needName}
                  </FieldError>
                </Field>
                <Field name="email" className="flex flex-col gap-1.5">
                  <FieldLabel className="text-[13px] font-medium text-fp-ink2">
                    {m.email}
                  </FieldLabel>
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
                  <FieldError match="valueMissing" className="text-[13px] text-red-300">
                    {m.needEmail}
                  </FieldError>
                  <FieldError match="typeMismatch" className="text-[13px] text-red-300">
                    {m.badEmail}
                  </FieldError>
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
                <p role="alert" className="mt-4 text-[13px] leading-relaxed text-red-300">
                  {m.failed}{' '}
                  <a href={`mailto:${WAITLIST_INBOX}`} className="underline underline-offset-2">
                    {WAITLIST_INBOX}
                  </a>
                </p>
              ) : null}

              <Button
                type="submit"
                size="xl"
                disabled={state === 'sending'}
                data-agent-confirm={m.confirm}
                className={cn('mt-6 w-full', state === 'sending' && 'cursor-progress')}
              >
                {state === 'sending' ? m.sending : m.submit}
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
