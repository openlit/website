import type { SVGProps } from 'react'

/*
 * Other companies' marks, drawn inline: lucide-react no longer ships brand
 * icons. Takes the same props as a lucide icon (className, size via class).
 * Decorative: the link or button around one names it.
 */

const GITHUB_PATH =
  'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3'

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number | string }

/** GitHub's mark, in the text colour. */
export function GithubIcon({
  strokeWidth: _strokeWidth,
  className = 'size-4',
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d={GITHUB_PATH} />
    </svg>
  )
}

/** The same mark under lucide's old short name. */
export const Github = GithubIcon
