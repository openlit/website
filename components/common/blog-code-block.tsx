'use client'

import { useRef, useState, type ReactNode } from 'react'
import { ButtonBase } from 'components/ui/button'

const CLIPBOARD =
  'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'

/**
 * A code block in a blog post, with a copy button. The button is always in
 * the page (keyboard, touch and agents can reach it) and fades in on hover
 * or focus for mouse users.
 */
export default function Pre({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  const onCopy = () => {
    setCopied(true)
    navigator.clipboard.writeText(ref.current?.querySelector('pre')?.textContent ?? '')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div ref={ref} className="group relative">
      <ButtonBase
        aria-label={copied ? 'Copied' : 'Copy code'} // i18n-ignore: blog posts are English only
        onClick={onCopy}
        className={`ease-(--ease-out) focus-visible:outline-hidden pointer-fine:opacity-0 absolute right-2 top-2 size-8 rounded border-2 bg-[#2a2a2e] p-1 transition-[opacity,border-color] duration-150 focus-visible:opacity-100 active:scale-[0.97] group-hover:opacity-100 ${
          copied ? 'border-[#c6f24e] opacity-100' : 'border-[#8a8a92]'
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          aria-hidden="true"
          className={copied ? 'text-[#c6f24e]' : 'text-[#d4d4d8]'}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={copied ? `${CLIPBOARD} m-6 9l2 2 4-4` : CLIPBOARD}
          />
        </svg>
      </ButtonBase>
      <pre>{children}</pre>
    </div>
  )
}
