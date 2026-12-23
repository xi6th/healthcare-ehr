'use client'

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, ListFilter, Search, X } from 'lucide-react'

export type FilterField = { id: string; label: string; options: string[] }
export type FilterRules = Record<string, string[]>

const EASE = [0.23, 1, 0.32, 1] as const

/**
 * Search plus one Filter button. The button opens a panel where you pick a field on the left
 * and any number of its values on the right; every field you set narrows the results further.
 * Active filters show as removable chips under the bar.
 */
export function FilterBar({
  query,
  onQuery,
  fields,
  rules,
  onRules,
  placeholder = 'Search',
  resultCount,
  trailing,
  actions,
}: {
  query: string
  onQuery: (q: string) => void
  fields: FilterField[]
  rules: FilterRules
  onRules: (r: FilterRules) => void
  placeholder?: string
  resultCount?: number
  trailing?: React.ReactNode
  /** Page-level buttons (Import, Export, New …), pushed to the right end of the bar. */
  actions?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [field, setField] = useState(fields[0]?.id)
  const active = Object.entries(rules).filter(([, v]) => v.length > 0)
  const activeCount = active.reduce((n, [, v]) => n + v.length, 0)
  const current = fields.find((f) => f.id === field) ?? fields[0]

  const toggle = (fid: string, value: string) => {
    const now = rules[fid] ?? []
    onRules({ ...rules, [fid]: now.includes(value) ? now.filter((v) => v !== value) : [...now, value] })
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-10 w-full min-w-0 items-center gap-2 rounded-lg border border-line-2 bg-surface px-4 transition-[border-color] duration-150 ease-out focus-within:border-forest-3 sm:w-[300px]">
          <Search size={15} className="shrink-0 text-fg-subtle" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-fg-subtle"
          />
          {query && (
            <button aria-label="Clear search" onClick={() => onQuery('')} className="text-fg-subtle hover:text-fg">
              <X size={14} />
            </button>
          )}
        </div>

        {fields.length > 0 && <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border px-4 text-[13.5px] font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
              activeCount ? 'border-forest bg-forest text-white' : 'border-line-2 bg-surface text-fg hover:border-fg-subtle'
            }`}
          >
            <ListFilter size={15} />
            Filter
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1 text-[11px] font-bold text-ink">{activeCount}</span>
            )}
          </button>

          <AnimatePresence>
            {open && (
              <>
                <button aria-label="Close filters" className="fixed inset-0 z-30 cursor-default" onClick={() => setOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE }}
                  className="absolute left-0 top-12 z-40 w-[min(520px,calc(100vw-40px))] origin-top-left overflow-hidden rounded-2xl border border-line-2 bg-surface shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)]"
                >
                  <div className="grid grid-cols-[180px_1fr]">
                    <ul className="border-r border-line p-2">
                      {fields.map((f) => {
                        const n = rules[f.id]?.length ?? 0
                        return (
                          <li key={f.id}>
                            <button
                              onClick={() => setField(f.id)}
                              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] font-semibold transition-colors duration-150 ease-out ${
                                current?.id === f.id ? 'bg-surface-2 text-fg' : 'text-fg-muted hover:bg-surface-2/60'
                              }`}
                            >
                              {f.label}
                              {n > 0 ? (
                                <span className="rounded-full bg-forest px-1.5 text-[11px] text-white">{n}</span>
                              ) : (
                                <ChevronRight size={14} className="text-fg-subtle" />
                              )}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="max-h-[320px] overflow-y-auto p-2">
                      <div className="px-3 pb-2 pt-1.5 text-[11.5px] font-semibold text-fg-subtle">{current?.label} is any of</div>
                      {current?.options.map((o) => {
                        const on = rules[current.id]?.includes(o)
                        return (
                          <button
                            key={o}
                            onClick={() => toggle(current.id, o)}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors duration-150 ease-out hover:bg-surface-2"
                          >
                            <span
                              className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-out ${
                                on ? 'border-forest bg-forest text-white' : 'border-line-2'
                              }`}
                            >
                              {on && <Check size={12} strokeWidth={3} />}
                            </span>
                            <span className="truncate">{o}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-line px-4 py-3">
                    <button onClick={() => onRules({})} disabled={!activeCount} className="text-[13px] font-semibold text-fg-muted hover:text-fg disabled:opacity-40">
                      Clear all
                    </button>
                    <button onClick={() => setOpen(false)} className="h-8 rounded-lg bg-forest px-4 text-[13px] font-semibold text-white">
                      {resultCount !== undefined ? `Show ${resultCount} results` : 'Done'}
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>}

        {trailing}
        {resultCount !== undefined && <span className={`hidden text-[12.5px] text-fg-subtle md:block ${actions ? 'md:ml-auto' : 'ml-auto'}`}>{resultCount} shown</span>}
        {actions && <div className={`flex flex-wrap items-center gap-2 ${resultCount === undefined ? 'ml-auto' : ''}`}>{actions}</div>}
      </div>

      <AnimatePresence initial={false}>
        {active.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-2 pt-3">
              {active.map(([fid, values]) => {
                const f = fields.find((x) => x.id === fid)
                return (
                  <span key={fid} className="inline-flex items-center gap-1.5 rounded-full border border-line-2 bg-surface py-1 pl-3 pr-1 text-[12.5px]">
                    <span className="text-fg-subtle">{f?.label}:</span>
                    <span className="max-w-[220px] truncate font-semibold">{values.join(', ')}</span>
                    <button
                      aria-label={`Remove ${f?.label} filter`}
                      onClick={() => onRules({ ...rules, [fid]: [] })}
                      className="flex h-5 w-5 items-center justify-center rounded-full text-fg-subtle hover:bg-surface-2 hover:text-fg"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )
              })}
              <button onClick={() => onRules({})} className="text-[12.5px] font-semibold text-forest-3 hover:underline">
                Clear all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Keep rows that match every field with a rule (any of its values) and the search text. */
export function applyFilters<T>(
  rows: T[],
  rules: FilterRules,
  get: (row: T, fieldId: string) => string | string[],
  query = '',
  searchText: (row: T) => string = () => '',
) {
  const q = query.trim().toLowerCase()
  return rows.filter((r) => {
    if (q && !searchText(r).toLowerCase().includes(q)) return false
    return Object.entries(rules).every(([fid, values]) => {
      if (!values.length) return true
      const v = get(r, fid)
      return Array.isArray(v) ? v.some((x) => values.includes(x)) : values.includes(v)
    })
  })
}

export const uniqueValues = (xs: string[]) => Array.from(new Set(xs)).sort()
