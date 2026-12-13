'use client'

import { useCallback, useMemo, useRef, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useNavigationLoader } from './navigation-loader'
import {
  BookOpen,
  Box,
  FileText,
  GitCompare,
  Layout,
  ListOrdered,
  Mail,
  Scale,
  Search as SearchIcon,
  ShieldCheck,
  Smartphone,
  XIcon,
} from 'lucide-react'
import { useAllDests, type Dest } from './site-sidebar'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
} from '@ui-sdk/react/command'
import { Logo } from './openlit-icons'
import type { SearchItem } from 'lib/search-index'
import { useLocale } from '@/components/i18n/locale'
import { hrefIn, SHELL } from 'lib/i18n/shell'

/*
 * The search dialog, in its own chunk: site-search.tsx loads it when the
 * dialog first opens (or once the page is idle), so the command menu's code
 * stays out of every page's first load.
 */

const CATEGORY_ICON = {
  Page: Layout,
  Blog: FileText,
  Compare: GitCompare,
  Docs: BookOpen,
} as const

// Pages, features and comparisons wear the icon the sidebar gives them.
const EXTRA_ICONS: Record<string, ReactNode> = {
  '/shorts': <Smartphone />,
  '/privacy-policy': <ShieldCheck />,
  '/terms': <Scale />,
  '/contact': <Mail />,
  '/sandbox': <Box />,
}
function iconFor(href: string, dests: Dest[]): ReactNode | undefined {
  if (EXTRA_ICONS[href]) return EXTRA_ICONS[href]
  const dest = dests.find((d) => d.href === href)
  if (dest) return dest.icon
  if (href.startsWith('/compare/')) return <GitCompare />
  if (href.startsWith('/guides/')) return <ListOrdered />
  return undefined
}

const GROUP_ORDER = ['Page', 'Compare', 'Blog', 'Docs'] as const

/**
 * Search, as openlit-platform's: a flow over the page (the page stays visible,
 * blurred), a bar with the logo and a close button, and the search in a box
 * between dashed guides. Results come grouped by kind.
 */
export default function SearchDialog({
  open,
  onOpenChange,
  items,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: SearchItem[]
}) {
  const router = useRouter()
  const locale = useLocale()
  const m = SHELL[locale]
  const { start: startNavigation } = useNavigationLoader()
  const { all: dests } = useAllDests()
  const byHref = useMemo(() => new Map(items.map((item) => [item.href, item])), [items])
  const groups = useMemo(
    () =>
      GROUP_ORDER.map((category) => ({
        category,
        items: items.filter((item) => item.category === category),
      })).filter((g) => g.items.length > 0),
    [items]
  )

  const goTo = useCallback(
    (href: string) => {
      const item = byHref.get(href)
      onOpenChange(false)
      if (!item) return
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer')
        return
      }
      const to = hrefIn(locale, item.href)
      startNavigation(to)
      router.push(to)
    },
    [byHref, onOpenChange, router, startNavigation, locale]
  )

  const inputRef = useRef<HTMLInputElement>(null)
  const box = useRef<HTMLDivElement>(null)

  return (
    <Dialog open={open} onOpenChange={(next) => onOpenChange(next)} closeOnOutsidePress={false}>
      <DialogContent
        initialFocus={() => inputRef.current}
        // A click outside the box closes it.
        onPointerDown={(event) => {
          if (!box.current?.contains(event.target as Node)) onOpenChange(false)
        }}
        className="outline-hidden bg-shell-bg/60 fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-hidden backdrop-blur-[2px]"
      >
        <header className="flex h-12 shrink-0 items-center justify-between pe-3 ps-4">
          <Logo uid="ol-search" />
          <DialogClose render={<Button variant="shell" size="icon" />} aria-label={m.close}>
            <XIcon className="size-4" aria-hidden />
          </DialogClose>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
          <div className="relative mt-3 grid border-y border-dashed border-shell-border lg:grid-cols-[1fr_minmax(0,46rem)_1fr]">
            <div className="flex flex-col px-4 pt-3 lg:items-end lg:px-12 lg:pt-5 lg:text-end">
              <DialogTitle className="text-sm font-medium text-shell-fg">{m.search}</DialogTitle>
            </div>
            <div className="border-shell-border p-3 lg:border-x lg:border-dashed">
              <div ref={box} className="rounded-xl border border-shell-border bg-shell-bg">
                <Command
                  className="flex flex-col"
                  filter="contains"
                  onAction={(value) => goTo(String(value))}
                >
                  <div className="flex items-center gap-2 border-b border-shell-border px-3">
                    <SearchIcon className="size-4 shrink-0 text-shell-muted-fg" aria-hidden />
                    <CommandInput
                      ref={inputRef}
                      aria-label={m.searchSite}
                      placeholder={m.searchPlaceholder}
                      className="outline-hidden pointer-coarse:text-base h-11 flex-1 appearance-none border-0 bg-transparent p-0 text-sm text-shell-fg placeholder:text-shell-muted-fg focus:[box-shadow:none]"
                    />
                  </div>
                  <CommandEmpty className="p-4 text-sm text-shell-muted-fg empty:hidden">
                    {m.noResults}
                  </CommandEmpty>
                  <CommandList className="max-h-[min(24rem,60dvh)] overflow-y-auto overscroll-contain p-1">
                    {groups.map((g) => (
                      <CommandGroup key={g.category}>
                        <CommandGroupLabel className="px-2 pb-1 pt-2 text-xs font-medium text-shell-muted-fg">
                          {m.searchGroups[g.category]}
                        </CommandGroupLabel>
                        {g.items.map((item) => {
                          const Icon = CATEGORY_ICON[item.category]
                          const icon = iconFor(item.href, dests) ?? <Icon />
                          return (
                            <CommandItem
                              key={item.id}
                              value={item.href}
                              label={item.title}
                              keywords={[item.description, item.keywords, item.category].filter(
                                (k): k is string => Boolean(k)
                              )}
                              className="flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-shell-fg data-[highlighted]:bg-shell-muted"
                            >
                              <CommandItemIcon className="flex text-shell-muted-fg [&_svg]:size-4">
                                {icon}
                              </CommandItemIcon>
                              <span className="truncate">{item.title}</span>
                            </CommandItem>
                          )
                        })}
                      </CommandGroup>
                    ))}
                  </CommandList>
                </Command>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
