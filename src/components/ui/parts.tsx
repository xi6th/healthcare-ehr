'use client'

import React from 'react'
import { motion } from 'framer-motion'

/** Title row at the top of every portal page. */
export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  tabs,
}: {
  title: React.ReactNode
  description?: string
  breadcrumb?: React.ReactNode
  actions?: React.ReactNode
  /** A <Tabs> row, shown plainly under the title card. */
  tabs?: React.ReactNode
}) {
  return (
    <div>
      <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          {breadcrumb && <div className="mb-1.5 text-[12.5px] font-medium uppercase tracking-[0.06em] text-fg-subtle">{breadcrumb}</div>}
          <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.025em]">{title}</h1>
          {description && <p className="mt-1.5 max-w-[640px] text-[14.5px] text-fg-muted">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {tabs && <div className="mt-2">{tabs}</div>}
    </div>
  )
}

type Tone = 'green' | 'amber' | 'rose' | 'sky' | 'neutral' | 'dark' | 'lime'
const tones: Record<Tone, string> = {
  green: 'bg-mint text-forest-3',
  amber: 'bg-amber-soft text-amber',
  rose: 'bg-rose-soft text-rose',
  sky: 'bg-sky-soft text-sky',
  neutral: 'bg-surface-2 text-fg-muted',
  dark: 'bg-forest text-white',
  lime: 'bg-lime text-forest',
}

export function Badge({ tone = 'neutral', dot, children }: { tone?: Tone; dot?: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-medium ${tones[tone]}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

/** Underlined tab strip. */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  className = 'px-5 sm:px-8 lg:px-10',
}: {
  tabs: { id: T; label: string; count?: number }[]
  value: T
  onChange: (id: T) => void
  /** Spacing and borders around the row; the default lines up with a page's side padding. */
  className?: string
}) {
  return (
    <div role="tablist" className={`flex gap-1 overflow-x-auto ${className}`}>
      {tabs.map((t) => {
        const on = t.id === value
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(t.id)}
            className={`relative flex items-center gap-2 whitespace-nowrap px-3 py-3.5 text-[14px] font-semibold transition-colors duration-150 ease-out ${
              on ? 'text-fg' : 'text-fg-subtle hover:text-fg'
            }`}
          >
            {t.label}
            {t.count !== undefined && (
              <span className={`rounded-full px-1.5 text-[11px] ${on ? 'bg-forest text-white' : 'bg-surface-2 text-fg-muted'}`}>
                {t.count}
              </span>
            )}
            {on && (
              <motion.span
                layoutId="tab-underline"
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-forest"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

/** A segmented control for small sets of views. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string; icon?: React.ReactNode }[]
  value: T
  onChange: (id: T) => void
}) {
  return (
    <div className="inline-flex rounded-full border border-line bg-surface p-1">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          aria-pressed={o.id === value}
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-150 ease-out ${
            o.id === value ? 'bg-forest text-white' : 'text-fg-muted hover:text-fg'
          }`}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface ${className}`}>{children}</div>
}
