'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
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
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { useAllDests, type Dest } from './site-sidebar'
import { Button } from '@/components/ui/button'
import { FlowOverlay } from '@/components/ui/flow-overlay'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
} from '@/components/ui/command'
import type { SearchItem } from 'lib/search-index'
import type { Found } from './site-search'
import { useLocale } from '@/components/i18n/locale'
import { hrefIn, SHELL } from 'lib/i18n/shell'

/*
 * The search dialog, in its own chunk: site-search.tsx loads it when the
 * dialog first opens (or someone heads for search), so the command menu's code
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

const NONE: SearchItem[] = []
const GROUP_ORDER = ['Page', 'Compare', 'Blog', 'Docs'] as const

/**
 * Search, as openlit-platform's: a flow over the page (the page stays visible,
 * blurred), a bar with the logo and a close button, and the search in a box
 * between dashed guides. Results come grouped by kind.
 */
export default function SearchDialog({
  open,
  onOpenChange,
  load,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Fetches what it searches: again after a failure, otherwise once. */
  load: () => Promise<Found>
}) {
  /** Undefined while it loads, which is each time it is cleared. */
  const [found, setFound] = useState<Found>()
  useEffect(() => {
    if (found) return
    let current = true
    void load().then((result) => current && setFound(result))
    return () => {
      current = false
    }
  }, [found, load])
  const items = Array.isArray(found) ? found : NONE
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

  return (
    <FlowOverlay
      open={open}
      onOpenChange={onOpenChange}
      title={m.search}
      closeLabel={m.close}
      initialFocus={() => inputRef.current}
      compact
    >
      <Command filter="contains" onAction={(value) => goTo(String(value))}>
        <CommandInput ref={inputRef} aria-label={m.searchSite} placeholder={m.searchPlaceholder} />
        {Array.isArray(found) ? <CommandEmpty>{m.noResults}</CommandEmpty> : null}
        {found === 'failed' ? (
          <CommandEmpty>
            {m.searchFailed}{' '}
            <Button variant="link" size="sm" onClick={() => setFound(undefined)}>
              {m.tryAgain}
            </Button>
          </CommandEmpty>
        ) : null}
        <CommandList>
          {groups.map((g) => (
            <CommandGroup key={g.category}>
              <CommandGroupLabel>{m.searchGroups[g.category]}</CommandGroupLabel>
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
                  >
                    <CommandItemIcon>{icon}</CommandItemIcon>
                    <span className="truncate">{item.title}</span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </FlowOverlay>
  )
}
