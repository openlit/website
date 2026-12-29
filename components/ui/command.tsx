'use client'

import {
  Command as CommandPrimitive,
  CommandEmpty as CommandEmptyPrimitive,
  CommandGroup,
  CommandGroupLabel as CommandGroupLabelPrimitive,
  CommandInput as CommandInputPrimitive,
  CommandItem as CommandItemPrimitive,
  CommandItemIcon as CommandItemIconPrimitive,
  CommandList as CommandListPrimitive,
} from '@ui-sdk/react/command'
import { SearchIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

/*
 * A list you search by typing (the site search): UI SDK's Command, so arrow
 * keys, Enter and an agent all work it. Load it only when it's opened.
 * Give CommandInput an accessible name.
 */

type Styled<T extends React.ElementType> = Omit<ComponentProps<T>, 'className'>

function Command(props: Styled<typeof CommandPrimitive>) {
  return <CommandPrimitive data-slot="command" className="flex flex-col" {...props} />
}

/** The search field, with its magnifier. */
function CommandInput(props: Styled<typeof CommandInputPrimitive>) {
  return (
    <div className="flex items-center gap-2 border-b border-shell-border px-3">
      <SearchIcon className="size-4 shrink-0 text-shell-muted-fg" aria-hidden />
      <CommandInputPrimitive
        data-slot="command-input"
        className="outline-hidden pointer-coarse:text-base h-11 flex-1 appearance-none border-0 bg-transparent p-0 text-sm text-shell-fg placeholder:text-shell-muted-fg focus:[box-shadow:none]"
        {...props}
      />
    </div>
  )
}

function CommandEmpty(props: Styled<typeof CommandEmptyPrimitive>) {
  return (
    <CommandEmptyPrimitive
      data-slot="command-empty"
      className="p-4 text-sm text-shell-muted-fg empty:hidden"
      {...props}
    />
  )
}

function CommandList(props: Styled<typeof CommandListPrimitive>) {
  return (
    <CommandListPrimitive
      data-slot="command-list"
      className="max-h-[min(24rem,60dvh)] overflow-y-auto overscroll-contain p-1"
      {...props}
    />
  )
}

function CommandGroupLabel(props: Styled<typeof CommandGroupLabelPrimitive>) {
  return (
    <CommandGroupLabelPrimitive
      data-slot="command-group-label"
      className="px-2 pb-1 pt-2 text-xs font-medium text-shell-muted-fg"
      {...props}
    />
  )
}

function CommandItem(props: Styled<typeof CommandItemPrimitive>) {
  return (
    <CommandItemPrimitive
      data-slot="command-item"
      className="menu-row flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-shell-fg"
      {...props}
    />
  )
}

function CommandItemIcon(props: Styled<typeof CommandItemIconPrimitive>) {
  return (
    <CommandItemIconPrimitive
      data-slot="command-item-icon"
      className="flex text-shell-muted-fg [&_svg]:size-4"
      {...props}
    />
  )
}

export {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
}
