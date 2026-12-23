'use client'

import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CornerDownLeft, Search, User, type LucideIcon } from 'lucide-react'

import { useMonitoring } from '@/contexts/MonitoringContext'
import { useAuth } from '@/contexts/AuthContext'
import { canAccess } from '@/lib/access'
import { navFor } from '@/lib/nav'

type Item = { id: string; group: 'Go to' | 'Patients'; title: string; subtitle: string; href: string; icon: LucideIcon }


/** Top-bar search with ⌘K / Ctrl+K: pages and patients. */
export function SearchBox() {
  const router = useRouter()
  const listId = useId()
  const { patients } = useMonitoring()
  const { user } = useAuth()
  const pages = useMemo<Item[]>(() => {
    const { top, sections } = navFor(user?.role)
    const item = (p: (typeof top)[number], subtitle: string): Item => ({ id: `p-${p.path}`, group: 'Go to', title: p.label, subtitle, href: p.path, icon: p.icon })
    return [...top.map((p) => item(p, 'Home')), ...sections.flatMap((s) => s.groups).flatMap((g) => g.pages.map((p) => item(p, g.label)))]
  }, [user?.role])
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return pages.slice(0, 8)
    const people: Item[] = patients
      .filter((p) => `${p.name} ${p.mrn}`.toLowerCase().includes(q))
      .filter(() => canAccess(user?.role, '/patients'))
      .slice(0, 5)
      .map((p) => ({ id: p.id, group: 'Patients', title: p.name, subtitle: `${p.mrn} · ${p.department}`, href: canAccess(user?.role, `/patients/${p.id}/edit`) ? `/patients/${p.id}/edit` : '/patients', icon: User }))
    return [...pages.filter((i) => `${i.title} ${i.subtitle}`.toLowerCase().includes(q)).slice(0, 6), ...people]
  }, [query, patients, pages, user?.role])
  const current = Math.min(active, results.length - 1)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        input.current?.focus()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (item?: Item) => {
    if (!item) return
    setQuery('')
    setOpen(false)
    input.current?.blur()
    router.push(item.href)
  }

  return (
    <div className="relative min-w-0 flex-1 sm:w-[260px] sm:flex-none xl:w-[340px]">
      <div className="flex h-11 items-center gap-3 rounded-2xl border border-line-2 bg-surface px-4 shadow-sm transition-[border-color,box-shadow] focus-within:border-forest-3 focus-within:ring-4 focus-within:ring-forest-3/20">
        <Search size={19} strokeWidth={1.75} className="shrink-0" />
        <input
          ref={input}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && current >= 0 ? `${listId}-${current}` : undefined}
          aria-label="Search pages and patients"
          autoComplete="off"
          value={query}
          placeholder="Search patients or pages…"
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
            setOpen(true)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') input.current?.blur()
            else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && results.length) {
              e.preventDefault()
              setActive((current + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length)
            } else if (e.key === 'Enter') go(results[current])
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-[14.5px] outline-none placeholder:text-fg-subtle"
        />
        <kbd className="hidden h-6 items-center rounded-md border border-line-2 bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted sm:flex">⌘K</kbd>
      </div>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label="Results"
          onMouseDown={(e) => e.preventDefault()}
          className="fixed inset-x-4 top-[68px] z-40 max-h-[min(460px,calc(100vh-110px))] overflow-y-auto rounded-2xl border border-line-2 bg-surface p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.45)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[420px]"
        >
          {results.length === 0 && <p className="px-3 py-8 text-center text-[13.5px] text-fg-muted">Nothing matched “{query.trim()}”.</p>}
          {results.map((r, i) => (
            <React.Fragment key={r.id}>
              {(i === 0 || results[i - 1].group !== r.group) && (
                <div role="presentation" className="px-3 pb-1 pt-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-fg-subtle">{r.group}</div>
              )}
              <div
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === current}
                onMouseMove={() => setActive(i)}
                onClick={() => go(r)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 ${i === current ? 'bg-surface-2' : ''}`}
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${i === current ? 'bg-forest text-white' : 'bg-surface-2 text-fg-muted'}`}>
                  <r.icon size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium">{r.title}</span>
                  <span className="block truncate text-[12.5px] text-fg-subtle">{r.subtitle}</span>
                </span>
                {i === current && <CornerDownLeft size={15} className="text-fg-subtle" />}
              </div>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  )
}
