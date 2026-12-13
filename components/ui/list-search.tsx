'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { CheckIcon, ChevronDownIcon, SearchIcon, XIcon } from 'lucide-react'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select'
import { cn } from 'lib/utils'

/*
 * Search and a category filter over a list the server already rendered (the
 * blog's posts, the guides). Each item carries `data-search` with its words
 * and `data-category` with its categories (space-separated); an item shows
 * when it matches every word and the chosen category. It sits in the page's
 * title bar (PageHeader's actions); ListSearchStatus goes where the list is.
 * Nothing is fetched and no list data ships to the browser. Items marked
 * `data-search-filler` (the blanks that square off a grid) hide while
 * filtering. `?q=` and `?category=` open it pre-set. Words come translated.
 */

export type ListCategories = {
  /** The filter's name. */
  label: string
  /** The choice that shows everything. */
  all: string
  options: { value: string; label: string }[]
}

const noSubscribe = () => () => {}
const param = (key: string) => () => new URLSearchParams(window.location.search).get(key) ?? ''
const ALL = '__all'

const control =
  'flex h-7 items-center rounded-md border border-shell-border bg-shell-bg text-shell-fg transition-[border-color,box-shadow] duration-150'

export function ListSearch({
  scope,
  label,
  placeholder,
  empty,
  clear,
  categories,
  className,
}: {
  /** The id of the element that holds the items. */
  scope: string
  label: string
  placeholder: string
  /** Shown when nothing matches. */
  empty: string
  /** The clear button's name. */
  clear: string
  categories?: ListCategories
  className?: string
}) {
  // From the address: empty on the server, the real value once hydrated.
  const qFromUrl = useSyncExternalStore(noSubscribe, param('q'), () => '')
  const catFromUrl = useSyncExternalStore(noSubscribe, param('category'), () => '')
  const [typed, setTyped] = useState<string | null>(null)
  const [picked, setPicked] = useState<string | null>(null)
  const query = typed ?? qFromUrl
  const known = categories?.options.some((o) => o.value === catFromUrl)
  const category = picked ?? (known ? catFromUrl : '')

  useEffect(() => {
    const root = document.getElementById(scope)
    if (!root) return
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    const on = words.length > 0 || category !== ''
    let shown = 0
    root.querySelectorAll<HTMLElement>('[data-search]').forEach((el) => {
      const text = (el.dataset.search ?? '').toLowerCase()
      const cats = (el.dataset.category ?? '').split(' ')
      const hit = words.every((w) => text.includes(w)) && (!category || cats.includes(category))
      el.hidden = !hit
      if (hit) shown++
    })
    root.querySelectorAll<HTMLElement>('[data-search-filler]').forEach((el) => {
      el.hidden = on
    })
    // A block whose items are all hidden hides too (marked data-search-group).
    root.querySelectorAll<HTMLElement>('[data-search-group]').forEach((group) => {
      group.hidden = on && !group.querySelector('[data-search]:not([hidden])')
    })
    const status = document.getElementById(`${scope}-status`)
    if (status) {
      const none = on && shown === 0
      status.textContent = none ? empty : ''
      status.classList.toggle('sr-only', !none)
    }
    if (typed === null && picked === null) return
    // Keep the filter in the address, so it can be shared or come back on Back.
    const url = new URL(window.location.href)
    if (query) url.searchParams.set('q', query)
    else url.searchParams.delete('q')
    if (category) url.searchParams.set('category', category)
    else url.searchParams.delete('category')
    window.history.replaceState(window.history.state, '', url)
  }, [query, category, typed, picked, scope, empty])

  const current = categories?.options.find((o) => o.value === category)

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {categories ? (
        <Select
          value={category || ALL}
          onValueChange={(value) => setPicked(!value || value === ALL ? '' : String(value))}
        >
          <SelectTrigger
            aria-label={categories.label}
            className={cn(
              control,
              'hover:border-shell-muted-fg/40 max-w-44 gap-1.5 px-2 text-[13px] outline-none focus-visible:border-[#fa7904]/70 focus-visible:ring-2 focus-visible:ring-[#fa7904]/25',
              category && 'border-[#fa7904]/60'
            )}
          >
            <SelectValue className="truncate">{current?.label ?? categories.all}</SelectValue>
            <ChevronDownIcon aria-hidden className="size-3.5 shrink-0 text-shell-muted-fg" />
          </SelectTrigger>
          <SelectContent
            align="end"
            sideOffset={4}
            className="outline-hidden z-50 m-0 max-h-80 min-w-48 overflow-y-auto rounded-lg border border-shell-border bg-shell-bg p-1 text-shell-fg shadow-lg"
          >
            <SelectList>
              {[{ value: ALL, label: categories.all }, ...categories.options].map((o) => (
                <SelectItem
                  key={o.value}
                  value={o.value}
                  className="outline-hidden flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-[13px] data-[highlighted]:bg-shell-muted"
                >
                  <SelectItemText className="flex-1">{o.label}</SelectItemText>
                  <SelectItemIndicator>
                    <CheckIcon aria-hidden className="text-(--px-orange) size-3.5" />
                  </SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      ) : null}
      <InputGroup
        className={cn(
          control,
          'w-[clamp(8rem,22vw,16rem)] gap-1.5 px-2 focus-within:border-[#fa7904]/70 focus-within:ring-2 focus-within:ring-[#fa7904]/25'
        )}
      >
        <SearchIcon aria-hidden className="size-3.5 shrink-0 text-shell-muted-fg" />
        <Input
          type="search"
          aria-label={label}
          placeholder={placeholder}
          value={query}
          onValueChange={(value: string) => setTyped(value)}
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          className="h-full min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-[16px] shadow-none outline-none ring-0 placeholder:text-shell-muted-fg focus:ring-0 sm:text-[13px] [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <InputClear
            aria-label={clear}
            className="hit flex size-5 items-center justify-center rounded-sm text-shell-muted-fg hover:text-shell-fg"
          >
            <XIcon aria-hidden className="size-3" />
          </InputClear>
        ) : null}
      </InputGroup>
    </div>
  )
}

/**
 * Where a ListSearch says nothing matched: put it where the list is. It is
 * read out as the results change, and shows only when there are none.
 */
export function ListSearchStatus({ scope, className }: { scope: string; className?: string }) {
  return (
    <p
      id={`${scope}-status`}
      role="status"
      className={cn('sr-only py-10 text-center text-[15px] text-fp-ink2', className)}
    />
  )
}
