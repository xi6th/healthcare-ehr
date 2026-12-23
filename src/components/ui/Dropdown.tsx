'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

export type DropdownOption = { value: string; label: string }

/**
 * The one dropdown the whole app uses. Focus stays on the trigger button; arrows move the highlight,
 * Enter or Space picks, Esc and Tab close. The menu opens upward when there is no room below.
 */
export function Dropdown({
  options,
  value,
  onChange,
  label,
  id,
  name,
  disabled,
  trigger,
  triggerClassName = '',
  menuClassName = '',
  align = 'left',
}: {
  options: DropdownOption[]
  value: string
  onChange: (value: string) => void
  /** Accessible name for the control and the list. */
  label: string
  id?: string
  name?: string
  disabled?: boolean
  trigger: (state: { open: boolean; current?: DropdownOption }) => React.ReactNode
  triggerClassName?: string
  menuClassName?: string
  align?: 'left' | 'right'
}) {
  const [open, setOpen] = useState(false)
  const [up, setUp] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const uid = useId()
  const found = options.findIndex((o) => o.value === value)
  const selected = Math.max(0, found)
  const current = options[selected]

  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [open])

  useEffect(() => {
    if (open) list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => {
    if (disabled) return
    const r = root.current?.getBoundingClientRect()
    setUp(!!r && window.innerHeight - r.bottom < 280 && r.top > window.innerHeight - r.bottom)
    setActive(selected)
    setOpen(true)
  }
  const pick = (i: number) => {
    onChange(options[i].value)
    setOpen(false)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) return show()
      setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (open) pick(active)
      else show()
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
    } else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div ref={root} className="relative min-w-0">
      {name && <input type="hidden" name={name} value={value} />}
      <button
        type="button"
        id={id}
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${uid}-list`}
        aria-activedescendant={open ? `${uid}-${active}` : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={triggerClassName}
      >
        {trigger({ open, current })}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list}
            id={`${uid}-list`}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: up ? 4 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: up ? 4 : -4 }}
            transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute z-40 max-h-64 min-w-full overflow-y-auto rounded-xl border border-line-2 bg-surface p-1 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.35)] ${up ? 'bottom-full mb-1.5' : 'top-full mt-1.5'} ${align === 'right' ? 'right-0' : 'left-0'} ${menuClassName}`}
          >
            {options.map((o, i) => (
              <li
                key={`${o.value}-${i}`}
                id={`${uid}-${i}`}
                role="option"
                aria-selected={i === selected}
                data-active={i === active}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(i)}
                className={`flex min-h-8 cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] ${i === active ? 'bg-surface-2' : ''} ${i === selected ? 'font-semibold' : 'text-fg-muted'}`}
              >
                {o.label || '—'}
                {i === selected && <Check size={14} aria-hidden className="shrink-0 text-forest-3" />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
