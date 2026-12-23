'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

import { Dropdown } from './Dropdown'

const pad = (n: number) => String(n).padStart(2, '0')
const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const fromIso = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
  if (!m) return null
  const d = new Date(+m[1], +m[2] - 1, +m[3])
  return Number.isNaN(d.getTime()) ? null : d
}
const MONTHS = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat('en-GB', { month: 'long' }).format(new Date(2000, i, 1)))
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const show = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const full = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

/**
 * A date field with its own calendar. Values are ISO strings (YYYY-MM-DD), like a native date input,
 * and onChange gets an event-shaped object so it drops in wherever an <input type="date"> was used.
 */
export function DatePicker({
  value,
  defaultValue,
  onChange,
  className = '',
  id,
  name,
  disabled,
  'aria-label': ariaLabel,
}: {
  value?: string
  defaultValue?: string
  onChange?: (e: { target: { value: string } }) => void
  className?: string
  id?: string
  name?: string
  disabled?: boolean
  'aria-label'?: string
}) {
  const [inner, setInner] = useState(defaultValue ?? '')
  const current = value ?? inner
  const picked = fromIso(current)
  const [open, setOpen] = useState(false)
  const [up, setUp] = useState(false)
  const [today, setToday] = useState('')
  const [view, setView] = useState({ y: 2000, m: 0 })
  const [cursor, setCursor] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLTableElement>(null)
  const uid = useId()

  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [open])

  // Keyboard moves the cursor; the matching day takes focus.
  useEffect(() => {
    if (open && cursor) grid.current?.querySelector<HTMLButtonElement>(`[data-date="${cursor}"]`)?.focus()
  }, [open, cursor])

  const openIt = () => {
    if (disabled) return
    const now = new Date()
    const start = picked ?? now
    const r = root.current?.getBoundingClientRect()
    setUp(!!r && window.innerHeight - r.bottom < 380 && r.top > window.innerHeight - r.bottom)
    setToday(toIso(now))
    setView({ y: start.getFullYear(), m: start.getMonth() })
    setCursor(toIso(start))
    setOpen(true)
  }
  const choose = (v: string) => {
    setInner(v)
    onChange?.({ target: { value: v } })
    setOpen(false)
    root.current?.querySelector<HTMLButtonElement>('button[aria-haspopup]')?.focus()
  }
  const shift = (months: number) => setView(({ y, m }) => {
    const d = new Date(y, m + months, 1)
    return { y: d.getFullYear(), m: d.getMonth() }
  })
  const move = (days: number, months = 0) => {
    const c = fromIso(cursor) ?? new Date()
    const next = months ? new Date(c.getFullYear(), c.getMonth() + months, Math.min(c.getDate(), 28)) : new Date(c.getFullYear(), c.getMonth(), c.getDate() + days)
    setCursor(toIso(next))
    setView({ y: next.getFullYear(), m: next.getMonth() })
  }
  const onDayKey = (e: React.KeyboardEvent) => {
    const map: Record<string, () => void> = {
      ArrowLeft: () => move(-1),
      ArrowRight: () => move(1),
      ArrowUp: () => move(-7),
      ArrowDown: () => move(7),
      PageUp: () => move(0, -1),
      PageDown: () => move(0, 1),
    }
    if (map[e.key]) {
      e.preventDefault()
      map[e.key]()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      root.current?.querySelector<HTMLButtonElement>('button[aria-haspopup]')?.focus()
    }
  }

  const first = new Date(view.y, view.m, 1)
  const lead = (first.getDay() + 6) % 7
  const days = Array.from({ length: 42 }, (_, i) => new Date(view.y, view.m, 1 - lead + i))
  const nowYear = today ? +today.slice(0, 4) : view.y
  const years = Array.from({ length: 111 }, (_, i) => String(nowYear + 10 - i))
  const yearOptions = years.includes(String(view.y)) ? years : [String(view.y), ...years]

  return (
    <div ref={root} className="relative min-w-0">
      {name && <input type="hidden" name={name} value={current} />}
      <button
        type="button"
        id={id}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${uid}-cal`}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openIt())}
        className={`flex items-center justify-between gap-2 text-left ${className}`}
      >
        <span className={`truncate ${picked ? '' : 'text-fg-subtle'}`}>{picked ? show.format(picked) : 'Select a date'}</span>
        <Calendar size={16} aria-hidden className="shrink-0 text-fg-subtle" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={`${uid}-cal`}
            role="dialog"
            aria-label="Choose a date"
            initial={{ opacity: 0, y: up ? 4 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: up ? 4 : -4 }}
            transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute left-0 z-40 w-[296px] max-w-[calc(100vw-2rem)] rounded-xl border border-line-2 bg-surface p-3 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.35)] ${up ? 'bottom-full mb-1.5' : 'top-full mt-1.5'}`}
          >
            <div className="flex items-center gap-1.5">
              <Dropdown
                label="Month"
                options={MONTHS.map((m, i) => ({ value: String(i), label: m }))}
                value={String(view.m)}
                onChange={(v) => setView((s) => ({ ...s, m: +v }))}
                triggerClassName="flex h-8 items-center gap-1 rounded-lg px-2 text-[13px] font-semibold hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-forest-3/40"
                trigger={({ current: c }) => (
                  <>
                    {c?.label} <ChevronDown size={13} aria-hidden className="text-fg-subtle" />
                  </>
                )}
              />
              <Dropdown
                label="Year"
                options={yearOptions.map((y) => ({ value: y, label: y }))}
                value={String(view.y)}
                onChange={(v) => setView((s) => ({ ...s, y: +v }))}
                triggerClassName="flex h-8 items-center gap-1 rounded-lg px-2 text-[13px] font-semibold hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-forest-3/40"
                trigger={({ current: c }) => (
                  <>
                    {c?.label} <ChevronDown size={13} aria-hidden className="text-fg-subtle" />
                  </>
                )}
              />
              <div className="ml-auto flex">
                <button type="button" aria-label="Previous month" onClick={() => shift(-1)} className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted hover:bg-surface-2 hover:text-fg">
                  <ChevronLeft size={16} />
                </button>
                <button type="button" aria-label="Next month" onClick={() => shift(1)} className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted hover:bg-surface-2 hover:text-fg">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <table ref={grid} role="grid" aria-label={`${MONTHS[view.m]} ${view.y}`} className="mt-2 w-full border-separate border-spacing-y-0.5 text-center">
              <thead>
                <tr>
                  {WEEKDAYS.map((w, i) => (
                    <th key={i} scope="col" className="h-8 text-[12px] font-medium text-fg-subtle">
                      {w}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 6 }, (_, r) => (
                  <tr key={r}>
                    {days.slice(r * 7, r * 7 + 7).map((d) => {
                      const k = toIso(d)
                      const inMonth = d.getMonth() === view.m
                      const isPicked = k === current
                      const isToday = k === today
                      return (
                        <td key={k} className="p-0">
                          <button
                            type="button"
                            data-date={k}
                            tabIndex={k === cursor ? 0 : -1}
                            aria-label={full.format(d)}
                            aria-pressed={isPicked}
                            onClick={() => choose(k)}
                            onKeyDown={onDayKey}
                            className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg text-[13px] tabular-nums transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-forest-3/60 ${
                              isPicked ? 'bg-forest font-semibold text-white' : `hover:bg-surface-2 ${inMonth ? 'text-fg' : 'text-fg-subtle/60'} ${isToday ? 'font-semibold text-forest-3 ring-1 ring-forest-3/50' : ''}`
                            }`}
                          >
                            {d.getDate()}
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-[13px] font-medium">
              <button type="button" onClick={() => choose('')} className="rounded-lg px-2 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">
                Clear
              </button>
              <button type="button" onClick={() => choose(today)} className="rounded-lg px-2 py-1 text-forest-3 hover:bg-surface-2">
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
