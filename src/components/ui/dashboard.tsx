'use client'

/** The building blocks shared by every role's dashboard: a calm grid of rounded cards on shadcn/ui. */
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/shadcn/avatar'
import { Button } from '@/components/shadcn/button'
import { Card } from '@/components/shadcn/card'
import { cn } from '@/lib/utils'
import type { Patient } from '@/data/mock'

const ease = [0.23, 1, 0.32, 1] as const
const card = 'rounded-[20px] border-line/50 shadow-none'
/** The deep green used by the highlighted figure and the buttons. */
const GREEN = 'bg-[linear-gradient(135deg,#1f7a57_0%,#0e4a36_55%,#0a3527_100%)] text-white'

export function DashboardShell({ title, subtitle, actions, children }: {
  title: string
  subtitle: string
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="w-full space-y-5">
        <header className="flex flex-col gap-4 pb-1 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.035em]">{title}</h1>
            <p className="mt-1 text-[14px] text-fg-subtle">{subtitle}</p>
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
        </header>
        {children}
      </motion.div>
    </MotionConfig>
  )
}

export function Action({ href, icon, primary, children }: { href: string; icon?: React.ReactNode; primary?: boolean; children: React.ReactNode }) {
  return (
    <Button asChild variant="ghost" className={cn('h-10 rounded-lg px-4 text-[13.5px] font-semibold', primary
      ? cn(GREEN, 'hover:text-white hover:brightness-110')
      : 'border border-forest-3/60 hover:bg-surface')}>
      <Link href={href}>{icon}{children}</Link>
    </Button>
  )
}

export function StatRow({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">{children}</div>
}

/** A headline figure that links to where it comes from. `featured` fills the first card. */
export function Stat({ label, value, note, href, featured, icon: Icon, spark }: {
  label: string
  value: React.ReactNode
  note: string
  href: string
  featured?: boolean
  icon?: LucideIcon
  /** Real counts or readings behind the figure; the tallest is picked out. */
  spark?: number[]
}) {
  return (
    <Link href={href} className="group">
      <Card className={cn(card, 'h-full p-5 transition-transform group-hover:-translate-y-0.5', featured && cn(GREEN, 'border-transparent'))}>
        <div className="flex items-start justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2.5 text-[13.5px] font-medium">
            {Icon && <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-lg', featured ? 'bg-white/15 text-white' : 'bg-mint text-forest-3')}><Icon size={17} /></span>}
            <span className="truncate">{label}</span>
          </span>
          <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-transform group-hover:rotate-45', featured ? 'border-transparent bg-white text-[#0a3527]' : 'border-fg/70')}>
            <ArrowUpRight size={15} />
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="text-[40px] font-medium leading-none tracking-[-0.045em] tabular-nums">{value}</div>
          {spark && spark.length > 1 && (
            <div aria-hidden className="flex h-10 items-end gap-[3px]">
              {spark.slice(-12).map((v, i, all) => (
                <span key={i} className={cn('w-[5px] rounded-sm', v === Math.max(...all) ? (featured ? 'bg-[#c6f36b]' : 'bg-forest-3') : featured ? 'bg-white/25' : 'bg-forest-3/20')}
                  style={{ height: `${Math.max(12, (v / (Math.max(...all) || 1)) * 100)}%` }} />
              ))}
            </div>
          )}
        </div>
        <p className={cn('mt-4 truncate text-[12px]', featured ? 'text-[#c6f36b]' : 'text-forest-3')}>{note}</p>
      </Card>
    </Link>
  )
}

export function Panel({ title, link, className, children }: {
  title: string
  link?: { href: string; label: string }
  className?: string
  children: React.ReactNode
}) {
  return (
    <Card className={cn(card, 'flex min-w-0 flex-col p-5', className)}>
      <div className="mb-4 flex min-h-8 items-center justify-between gap-3">
        <h2 className="text-[15.5px] font-semibold tracking-[-0.01em]">{title}</h2>
        {link && (
          <Link href={link.href} className="shrink-0 rounded-md border border-forest-3/50 px-3 py-1 text-[12px] font-semibold transition-colors hover:bg-surface-2">
            {link.label}
          </Link>
        )}
      </div>
      {children}
    </Card>
  )
}

const hatch = '[background:repeating-linear-gradient(45deg,transparent,transparent_4px,rgb(var(--c-fg-subtle)/0.45)_4px,rgb(var(--c-fg-subtle)/0.45)_5.5px)]'
const SHADES = ['bg-[#1f7a57]', 'bg-[#0f4632] dark:bg-[#2c8f68]', 'bg-[#5cbc92]']

/** Counts as fat rounded columns. A category with nothing in it is striped. */
export function Bars({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  const top = data.findIndex((d) => d.value === max)
  return (
    <div className="flex h-44 flex-1 items-end justify-between gap-2.5">
      {data.map((d, i) => (
        <div key={d.label} title={`${d.label}: ${d.value}`} className="flex h-full min-w-0 flex-1 flex-col items-center gap-2">
          <div className="relative flex w-full max-w-[46px] flex-1 items-end">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: d.value ? `${35 + (d.value / max) * 55}%` : `${i % 2 ? 62 : 74}%` }}
              transition={{ duration: 0.6, delay: i * 0.04, ease }}
              className={cn('relative w-full rounded-full', d.value ? SHADES[i % SHADES.length] : hatch)}
            >
              {i === top && d.value > 0 && (
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums">{d.value}</span>
              )}
            </motion.div>
          </div>
          <span className="w-full truncate text-center text-[11px] text-fg-subtle">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

const SEGMENT = { good: '#1f7a57', warn: '#d99a2b', bad: '#d1493f', rest: 'url(#hatch)' }
const ARC = 'M22 108a88 88 0 0 1 176 0'

/** A thick half ring, with the first part's share in the middle. `rest` parts are striped. */
export function Gauge({ parts, caption }: { parts: { label: string; value: number; tone: keyof typeof SEGMENT }[]; caption: string }) {
  const total = parts.reduce((n, p) => n + p.value, 0)
  let offset = 0
  return (
    <div className="flex flex-1 flex-col justify-end">
      <div className="relative mx-auto w-full max-w-[250px]">
        <svg viewBox="0 0 220 118" className="w-full" aria-hidden>
          <defs>
            <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="2" height="6" className="fill-fg-subtle/50" />
            </pattern>
          </defs>
          <path d={ARC} fill="none" stroke="url(#hatch)" strokeWidth="36" />
          {total > 0 && parts.map((p) => {
            const share = (p.value / total) * 100
            const start = offset
            offset += share
            return share > 0 && p.tone !== 'rest' && (
              <path key={p.label} d={ARC} fill="none" stroke={SEGMENT[p.tone]} strokeWidth="36" pathLength={100} strokeDasharray={`${share} 200`} strokeDashoffset={-start} />
            )
          })}
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <div className="text-[36px] font-medium leading-none tracking-[-0.045em] tabular-nums">{total ? Math.round((parts[0].value / total) * 100) : 0}%</div>
          <div className="mt-1 text-[11.5px] text-forest-3">{caption}</div>
        </div>
      </div>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11.5px] text-fg-subtle">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-1.5">
            <span className={cn('h-2.5 w-2.5 rounded-full', p.tone === 'rest' && hatch)} style={p.tone === 'rest' ? undefined : { background: SEGMENT[p.tone] }} />
            {p.label} {p.value}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function PersonAvatar({ name, src, className }: { name: string; src?: string; className?: string }) {
  const initials = name.replace(/^Dr\.?\s+/i, '').split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <Avatar className={cn('h-9 w-9', className)}>
      {src && <AvatarImage src={src} alt="" className="object-cover" />}
      <AvatarFallback className="bg-mint text-[12px] font-bold text-forest-3">{initials}</AvatarFallback>
    </Avatar>
  )
}

/** The one thing to do next, with a single large button. */
export function Reminder({ title, heading, detail, href, action }: { title: string; heading: string; detail: string; href: string; action: string }) {
  return (
    <Panel title={title} className="lg:col-span-3">
      <p className="text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#0f4632] dark:text-[#8fe0ba]">{heading}</p>
      <p className="mb-5 mt-2 text-[12.5px] text-fg-subtle">{detail}</p>
      <Button asChild className={cn('mt-auto h-11 rounded-lg text-[13.5px] font-semibold hover:brightness-110', GREEN)}>
        <Link href={href}>{action}</Link>
      </Button>
    </Panel>
  )
}

const waves = (
  <svg aria-hidden viewBox="0 0 300 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-25">
    {[0, 14, 28, 42, 56, 70].map((dy) => (
      <path key={dy} d={`M-20 ${190 - dy}C60 ${120 - dy} 130 ${250 - dy} 210 ${150 - dy}S300 ${60 - dy} 340 ${90 - dy}`} fill="none" stroke="#3fae7f" strokeWidth="1" />
    ))}
  </svg>
)

/** The dark feature card. */
export function DarkCard({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <Card className={cn('relative flex min-h-[230px] flex-col overflow-hidden rounded-[20px] border-0 bg-[linear-gradient(160deg,#0b3b2a,#03140f)] p-5 text-white shadow-none', className)}>
      {waves}
      <h2 className="relative text-[15px] font-medium">{title}</h2>
      <div className="relative flex flex-1 flex-col items-center justify-center text-center">{children}</div>
    </Card>
  )
}

/** Monitored patients' heart rate as it arrives, one patient at a time. */
export function LiveHeart({ patients, className }: { patients: Patient[]; className?: string }) {
  const watched = patients.filter((p) => p.isMonitored)
  const [index, setIndex] = useState<number | null>(null)
  const [history, setHistory] = useState<Record<string, number[]>>({})
  const critical = Math.max(0, watched.findIndex((p) => p.status === 'Critical'))
  const patient = watched[(index ?? critical) % (watched.length || 1)]

  useEffect(() => {
    setHistory((prev) => {
      const next = { ...prev }
      for (const p of patients) if (p.isMonitored) next[p.id] = [...(prev[p.id] ?? []), Math.round(p.vitals.hr)].slice(-30)
      return next
    })
  }, [patients])

  const points = (patient && history[patient.id]) || []
  const low = Math.min(...points) - 4
  const span = Math.max(...points) + 4 - low
  const path = points.map((v, i) => `${i ? 'L' : 'M'}${(i / Math.max(1, points.length - 1)) * 200} ${36 - ((v - low) / span) * 32}`).join('')
  const step = (by: number) => setIndex(((index ?? critical) + by + watched.length) % watched.length)
  const arrow = 'grid h-9 w-9 place-items-center rounded-lg bg-white text-[#06251a] transition-transform hover:scale-105 disabled:opacity-30'

  return (
    <DarkCard title="Live heart rate" className={className}>
      {!patient ? <p className="text-[13px] text-white/60">No patient is being monitored.</p> : <>
        <p className="text-[40px] font-medium leading-none tracking-[-0.04em] tabular-nums">
          {Math.round(patient.vitals.hr)}<span className="ml-1.5 text-[13px] tracking-normal text-white/55">bpm</span>
        </p>
        <svg aria-hidden viewBox="0 0 200 40" className="mt-2 h-9 w-full">
          <path d={path} fill="none" stroke="#c6f36b" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <p className="mt-1 text-[12.5px] text-white/70">{patient.name} · simulated</p>
        <div className="mt-3 flex gap-3">
          <button onClick={() => step(-1)} disabled={watched.length < 2} aria-label="Previous patient" className={arrow}><ChevronLeft size={17} /></button>
          <button onClick={() => step(1)} disabled={watched.length < 2} aria-label="Next patient" className={arrow}><ChevronRight size={17} /></button>
        </div>
      </>}
    </DarkCard>
  )
}

const TAGS = {
  green: 'border-forest-3/20 bg-mint text-forest-3', amber: 'border-amber/20 bg-amber-soft text-amber', rose: 'border-rose/20 bg-rose-soft text-rose',
  sky: 'border-sky/20 bg-sky-soft text-sky', neutral: 'border-line bg-surface-2 text-fg-muted',
}

export function Badge({ tone = 'neutral', children }: { tone?: keyof typeof TAGS; children: React.ReactNode }) {
  return <span className={cn('shrink-0 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10.5px] font-semibold', TAGS[tone])}>{children}</span>
}

export function List({ empty, children }: { empty: string; children: React.ReactNode }) {
  return React.Children.count(children) ? (
    <ul className="space-y-3.5">{children}</ul>
  ) : (
    <p className="grid flex-1 place-items-center py-8 text-center text-[13px] text-fg-subtle">{empty}</p>
  )
}

/** One line of a list: something on the left, two lines of text, and a status or action. */
export function Item({ lead, title, detail, href, end }: {
  lead?: React.ReactNode
  title: string
  detail?: string
  href?: string
  end?: React.ReactNode
}) {
  const text = (
    <>
      <span className="block truncate text-[13px] font-semibold leading-tight">{title}</span>
      {detail && <span className="mt-0.5 block truncate text-[11.5px] text-fg-subtle">{detail}</span>}
    </>
  )
  return (
    <li className="flex items-center gap-3">
      {lead}
      {href ? <Link href={href} className="min-w-0 flex-1 hover:underline">{text}</Link> : <span className="min-w-0 flex-1">{text}</span>}
      {end}
    </li>
  )
}

/** A small coloured icon tile for list rows. */
export function Tile({ tone = 'green', children }: { tone?: 'green' | 'amber' | 'rose' | 'sky'; children: React.ReactNode }) {
  const colour = { green: 'bg-mint text-forest-3', amber: 'bg-amber-soft text-amber', rose: 'bg-rose-soft text-rose', sky: 'bg-sky-soft text-sky' }[tone]
  return <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-xl', colour)}>{children}</span>
}

/** How many rows fall in each group, in the order given. */
export function countBy<T>(rows: T[], labels: string[], of: (row: T) => string) {
  return labels.map((label) => ({ label, value: rows.filter((r) => of(r) === label).length }))
}
