import { cn } from 'lib/utils'

/*
 * Code in a terminal window: three pixel lights and the file's name on the
 * bar, then the lines, comments dimmed. Always dark. Code is never
 * translated; its file name and the words around it come from the page's
 * data.
 */
export function CodeBlock({
  file,
  code,
  className,
}: {
  /** The file name on the bar. */
  file: string
  code: string
  className?: string
}) {
  return (
    <figure
      className={cn(
        'overflow-hidden rounded-sm border border-fp-line2 bg-[#0b0b10] text-start shadow-[4px_4px_0_#000]',
        className
      )}
    >
      <figcaption className="flex items-center gap-2 border-b border-[#2a2a33] px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 bg-[#ff5a4c]" />
          <span className="size-2 bg-[#ffd166]" />
          <span className="size-2 bg-[#c6f24e]" />
        </span>
        <span className="ms-2 font-mono text-[12px] text-[#b0aaa0]">{file}</span>
      </figcaption>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.7] text-[#f6f2ea] sm:text-[14px]">
        <code>
          {code.split('\n').map((line, i) => (
            <span key={i} className={`block ${/^\s*(#|\/\/)/.test(line) ? 'text-[#8a857c]' : ''}`}>
              {line || ' '}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
