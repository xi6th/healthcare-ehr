'use client'

/** The dashboard: a greeting, three figures, who you are looking after, and the diary. */
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, MotionConfig } from 'framer-motion'
import {
  Activity, ArrowRight, BarChart2, CalendarCheck, ChevronLeft, ChevronRight, ClipboardList, Droplet, FileText, FlaskConical,
  Mail, MessageSquare, Pill, Trophy, UserPlus, Users, Video, type LucideIcon,
} from 'lucide-react'

import { useAuth, type UserRole } from '@/contexts/AuthContext'
import { canAccess } from '@/lib/access'
import { useMonitoring } from '@/contexts/MonitoringContext'
import { Badge, PersonAvatar } from '@/components/ui/dashboard'
import { HeroArt } from '@/components/ui/HeroArt'
import { cn } from '@/lib/utils'

type Tone = 'green' | 'amber' | 'sky' | 'rose'
const TONE: Record<Tone, string> = { green: 'bg-mint text-forest-3', amber: 'bg-amber-soft text-amber', sky: 'bg-sky-soft text-sky', rose: 'bg-rose-soft text-rose' }
const BUTTON = 'bg-forest text-white hover:opacity-90'
/** The one card every section of this page sits in. */
const card = 'rounded-2xl border border-line bg-surface p-5'

type Figure = { label: string; value: number; href: string; icon: LucideIcon; tone: Tone }
type Person = { id: string; name: string; detail: string; href: string; photo?: string; percent?: number; measure: string; foot: string }
type Event = { id: string; title: string; detail: string; when: string; href: string; icon: LucideIcon; tone: Tone }
type Visit = { id: string; date: string; time: string; title: string; detail: string; href: string; video?: boolean }
type Link4 = { label: string; href: string; icon: LucideIcon; tone: Tone }
type Content = {
  line: string
  action: { label: string; href: string }
  figures: Figure[]
  people: { title: string; href: string; items: Person[] }
  progress: { title: string; caption: string; parts: { label: string; value: number; colour: string }[]; note: string }
  activity: Event[]
  banner: { title: string; text: string; label: string; href: string }
  visits: Visit[]
  links: Link4[]
}

const [DONE, DOING, TODO] = ['#1f7a57', '#4a86e0', '#c9cfc4']

/** What a member of staff sees, from the records. */
function useStaffContent(role: string): Content {
  const { patients, appointments, labResults, orders, messages, staffMembers } = useMonitoring()
  const nameOf = (id: string) => patients.find((p) => p.id === id)?.name ?? 'Unknown patient'
  const booked = appointments.filter((a) => a.status === 'Scheduled' || a.status === 'Pending Approval')
  const toReview = labResults.filter((l) => l.status !== 'Reviewed')
  const unread = messages.filter((m) => !m.read)
  const clinical = role === 'doctor' || role === 'nurse'
  const desk = role === 'receptionist'
  const can = (href: string) => canAccess(role as UserRole, href)
  const chart = (id: string) => (can(`/patients/${id}/edit`) ? `/patients/${id}/edit` : '/patients')
  const count = <T extends { status: string }>(rows: T[], s: string) => rows.filter((r) => r.status === s).length

  const figures: Figure[] = [
    { label: 'Patients', value: patients.length, href: '/patients', icon: Users, tone: 'sky' },
    { label: 'Booked visits', value: booked.length, href: '/appointments', icon: CalendarCheck, tone: 'green' },
    role === 'admin' ? { label: 'Staff', value: staffMembers.length, href: '/staff', icon: ClipboardList, tone: 'amber' }
      : role === 'receptionist' ? { label: 'Unread messages', value: unread.length, href: '/messages', icon: Mail, tone: 'amber' }
      : { label: 'Results to review', value: toReview.length, href: '/labs', icon: FlaskConical, tone: 'amber' },
  ]

  return {
    line: toReview.length && clinical ? `${toReview.length} results and ${booked.length} visits are waiting for you.` : `${booked.length} visits are booked and ${unread.length} messages are unread.`,
    action: clinical ? { label: 'Start your round', href: '/vitals' } : role === 'admin' ? { label: 'Manage accounts', href: '/admin/users' } : { label: 'Book a visit', href: '/appointments/new' },
    figures,
    people: {
      title: 'Current patients',
      href: '/patients',
      items: [...patients].sort((a, b) => Number(b.status === 'Critical') - Number(a.status === 'Critical')).slice(0, 4).map((p) => ({
        id: p.id, name: p.name, href: chart(p.id), photo: p.photoUrl,
        // Reception sees who the patient is and where they are, not their condition or vitals.
        detail: desk ? p.department : p.condition,
        ...(desk ? { measure: '', foot: p.mrn } : { percent: Math.round(p.vitals.spo2), measure: 'Oxygen', foot: `${p.status} · ${Math.round(p.vitals.hr)} bpm` }),
      })),
    },
    progress: clinical ? {
      title: 'Order progress', caption: 'Completed',
      parts: [{ label: 'Completed', value: count(orders, 'Completed'), colour: DONE }, { label: 'In progress', value: count(orders, 'In Progress'), colour: DOING }, { label: 'Pending', value: count(orders, 'Pending'), colour: TODO }],
      note: `Urgent or STAT orders still open: ${orders.filter((o) => o.priority !== 'Routine' && o.status !== 'Completed').length}`,
    } : {
      title: 'Visit progress', caption: 'Completed',
      parts: [{ label: 'Completed', value: count(appointments, 'Completed'), colour: DONE }, { label: 'Booked', value: count(appointments, 'Scheduled'), colour: DOING }, { label: 'Awaiting approval', value: count(appointments, 'Pending Approval'), colour: TODO }],
      note: `Booking requests to approve: ${count(appointments, 'Pending Approval')}`,
    },
    activity: [
      ...unread.slice(0, 2).map((m): Event => ({ id: `m${m.id}`, title: `Message from ${m.sender}`, detail: m.content, when: m.timestamp, href: `/messages/${m.id}`, icon: MessageSquare, tone: m.priority === 'Urgent' ? 'rose' : 'green' })),
      ...labResults.slice(0, 2).map((l): Event => ({ id: `l${l.id}`, title: `${l.testName}: ${l.status.toLowerCase()}`, detail: nameOf(l.patientId), when: l.date, href: can(`/labs/${l.id}/edit`) ? `/labs/${l.id}/edit` : '/labs', icon: FlaskConical, tone: 'sky' })),
      ...orders.slice(0, 2).map((o): Event => ({ id: `o${o.id}`, title: `${o.type} order: ${o.name}`, detail: `${o.patientName} · ${o.orderedBy}`, when: o.date, href: can(`/orders/${o.id}/edit`) ? `/orders/${o.id}/edit` : '/orders', icon: ClipboardList, tone: 'amber' })),
    ].filter((e) => can(e.href)).slice(0, 4),
    banner: can('/blood-donors')
      ? { title: 'Need rare blood?', text: 'Search the donor register for a compatible match.', label: 'Find a donor', href: '/blood-donors' }
      : { title: 'Waiting on a reply?', text: 'Check the messages sent to the front desk.', label: 'Open messages', href: '/messages' },
    visits: booked.map((a) => ({ id: a.id, date: a.date, time: a.time, title: a.patientName, detail: `${a.type} · ${a.doctorName}`, href: `/appointments/${a.id}/edit` })),
    // The first four of these that the role can open.
    links: ([
      { label: 'New patient', href: '/patients/new', icon: UserPlus, tone: 'sky' },
      { label: 'Lab results', href: '/labs', icon: FlaskConical, tone: 'green' },
      { label: 'Live vitals', href: '/vitals', icon: Activity, tone: 'rose' },
      { label: 'Insights', href: '/insights', icon: BarChart2, tone: 'amber' },
      { label: 'Appointments', href: '/appointments', icon: CalendarCheck, tone: 'green' },
      { label: 'Messages', href: '/messages', icon: MessageSquare, tone: 'sky' },
      { label: 'Video call', href: '/telemedicine', icon: Video, tone: 'rose' },
    ] as Link4[]).filter((l) => can(l.href)).slice(0, 4),
  }
}

/** Sample content: demo patient accounts are not yet linked to a patient record. */
const PATIENT: Content = {
  line: 'Your next visit is on 20 January. This page shows sample information.',
  action: { label: 'See my visits', href: '/my/visits' },
  figures: [
    { label: 'Upcoming visits', value: 2, href: '/my/visits', icon: CalendarCheck, tone: 'sky' },
    { label: 'Medicines', value: 3, href: '/my/medicines', icon: Pill, tone: 'green' },
    { label: 'Recent results', value: 3, href: '/my/results', icon: FileText, tone: 'amber' },
  ],
  people: {
    title: 'Your medicines (sample)', href: '/my/medicines',
    items: [['1', 'Metformin 500mg', 'Twice daily', 18], ['2', 'Lisinopril 10mg', 'Once daily', 25], ['3', 'Vitamin D3 1000IU', 'Once daily', 20]].map(([id, name, detail, days]) => ({
      id: String(id), name: String(name), detail: String(detail), href: '/my/medicines', percent: Math.round((Number(days) / 30) * 100), measure: 'Supply', foot: `${days} days left`,
    })),
  },
  progress: {
    title: 'Doses this month (sample)', caption: 'On time',
    parts: [{ label: 'On time', value: 78, colour: DONE }, { label: 'Late', value: 9, colour: DOING }, { label: 'Missed', value: 3, colour: TODO }],
    note: 'Most doses are on time. Keep it up.',
  },
  activity: [
    { id: 'a', title: 'Lipid panel needs a talk', detail: 'Raise it at your next visit', when: '10 Dec', href: '/my/results', icon: FileText, tone: 'amber' },
    { id: 'b', title: 'Blood count is normal', detail: 'Complete blood count', when: '10 Dec', href: '/my/results', icon: FlaskConical, tone: 'green' },
    { id: 'c', title: 'A1C is normal', detail: 'Three-month check', when: '15 Nov', href: '/my/results', icon: FlaskConical, tone: 'sky' },
  ],
  banner: { title: 'Questions about your care?', text: 'Your health page shows your history and trends.', label: 'Open my health', href: '/insights' },
  visits: [
    { id: 'v1', date: '2027-01-20', time: '10:00', title: 'Dr. Sarah Reynolds', detail: 'Follow-up · Clinic', href: '/my/visits' },
    { id: 'v2', date: '2027-02-05', time: '14:30', title: 'Dr. Michael Chen', detail: 'Consultation · Video', href: '/my/visits', video: true },
  ],
  links: [
    { label: 'My visits', href: '/my/visits', icon: CalendarCheck, tone: 'sky' },
    { label: 'Medicines', href: '/my/medicines', icon: Pill, tone: 'green' },
    { label: 'Results', href: '/my/results', icon: FileText, tone: 'amber' },
    { label: 'My health', href: '/insights', icon: BarChart2, tone: 'rose' },
  ],
}

export function Home() {
  const { user } = useAuth()
  const role = user?.role ?? 'doctor'
  const staff = useStaffContent(role)
  const content = role === 'patient' ? PATIENT : staff

  const [greeting, setGreeting] = useState('Welcome back')
  useEffect(() => {
    const hour = new Date().getHours()
    setGreeting(hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening')
  }, [])
  const name = !user ? '' : role === 'doctor' ? `Dr. ${user.name.split(' ').pop()}` : role === 'admin' ? 'Admin' : user.name.split(' ')[0]

  const { progress, people, banner } = content
  const total = progress.parts.reduce((n, p) => n + p.value, 0)
  const share = total ? Math.round((progress.parts[0].value / total) * 100) : 0

  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:grid-cols-12">
          <section className={cn(card, 'flex min-h-[190px] items-center gap-4 sm:col-span-3 xl:col-span-6')}>
            <div className="max-w-[330px] flex-1">
              <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.03em]">{greeting}{name && `, ${name}`}</h1>
              <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{content.line}</p>
              <Link href={content.action.href} className={cn('mt-4 inline-flex h-10 items-center gap-2 rounded-lg px-4 text-[13.5px] font-semibold', BUTTON)}>
                {content.action.label} <ArrowRight size={15} />
              </Link>
            </div>
            <HeroArt className="ml-auto hidden h-36 max-w-[42%] md:block" />
          </section>
          {content.figures.map(({ label, value, href, icon: Icon, tone }) => (
            <Link key={label} href={href} className={cn(card, 'group flex flex-col transition-colors hover:border-forest-3 xl:col-span-2')}>
              <span className={cn('grid h-12 w-12 place-items-center rounded-2xl', TONE[tone])}><Icon size={20} /></span>
              <span className="mt-4 text-[13.5px] font-semibold">{label}</span>
              <span className="mt-1 text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums">{value}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-3 text-[12.5px] font-semibold text-forest-3">View all <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="min-w-0 space-y-4 xl:col-span-8">
            <section className={card}>
              <Heading title={people.title} href={people.href} />
              <ul className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2', people.items.length > 3 ? '2xl:grid-cols-4' : 'sm:grid-cols-1 2xl:grid-cols-3')}>
                {people.items.map((p) => !p.photo ? <Medicine key={p.id} item={p} /> : (
                  <li key={p.id}>
                    <Link href={p.href} className="block overflow-hidden rounded-xl border border-line transition-[transform,border-color] duration-200 ease-out hover:border-forest-3 motion-safe:hover:relative motion-safe:hover:z-10 motion-safe:hover:scale-[1.03]">
                      <div className="grid h-28 place-items-center bg-surface-2">
                        <PersonAvatar name={p.name} src={p.photo.replace('w=100&h=100', 'w=200&h=200')} className="h-20 w-20" />
                      </div>
                      <div className="p-3.5">
                        <p className="truncate text-[13.5px] font-semibold">{p.name}</p>
                        <p className="truncate text-[12px] text-fg-subtle">{p.detail}</p>
                        {p.percent !== undefined && (
                        <div className="mt-3 flex items-center gap-2" title={`${p.measure} ${p.percent}%`}>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2"><span className="block h-full rounded-full bg-forest-3" style={{ width: `${Math.min(100, p.percent)}%` }} /></span>
                          <span className="text-[11.5px] font-semibold tabular-nums">{p.percent}%</span>
                        </div>
                        )}
                        <p className="mt-2 truncate text-[11.5px] text-fg-subtle">{p.measure ? `${p.measure} · ${p.foot}` : p.foot}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <section className={cn(card, 'flex flex-col lg:col-span-5')}>
                <Heading title={progress.title} />
                <div className="flex flex-1 items-center gap-4">
                  <Ring parts={progress.parts} share={share} caption={progress.caption} />
                  <ul className="min-w-0 flex-1 space-y-3 text-[12.5px]">
                    {progress.parts.map((p) => (
                      <li key={p.label} className="flex items-center gap-2">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: p.colour }} />
                        <span className="min-w-0 flex-1 truncate">{p.label}</span>
                        <span className="font-semibold tabular-nums">{p.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-4 flex items-center gap-3 rounded-xl bg-amber-soft px-3 py-3 text-[12.5px] font-medium">
                  <Trophy size={20} className="shrink-0 text-amber" /> {progress.note}
                </p>
              </section>

              <section className={cn(card, 'lg:col-span-7')}>
                <Heading title="Recent activity" />
                <ul className="divide-y divide-line">
                  {content.activity.map(({ id, title, detail, when, href, icon: Icon, tone }) => (
                    <li key={id}>
                      <Link href={href} className="flex items-center gap-3 py-2.5 hover:underline">
                        <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-xl', TONE[tone])}><Icon size={16} /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold">{title}</span>
                          <span className="block truncate text-[11.5px] text-fg-subtle">{detail}</span>
                        </span>
                        <span className="shrink-0 text-[11.5px] text-fg-subtle">{when}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className={cn(card, 'flex flex-wrap items-center gap-4')}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-soft text-rose">{banner.href === '/blood-donors' ? <Droplet size={22} /> : <MessageSquare size={22} />}</span>
              <div className="min-w-0 flex-1">
                <h2 className="text-[15px] font-semibold">{banner.title}</h2>
                <p className="text-[12.5px] text-fg-muted">{banner.text}</p>
              </div>
              <Link href={banner.href} className={cn('inline-flex h-10 items-center gap-2 rounded-lg px-4 text-[13px] font-semibold', BUTTON)}>{banner.label} <ArrowRight size={14} /></Link>
            </section>
          </div>

          <aside className="min-w-0 space-y-4 xl:col-span-4">
            <section className={card}><Diary visits={content.visits} allHref={role === 'patient' ? '/my/visits' : '/appointments'} /></section>
            <section className={card}>
              <Heading title="Quick links" />
              <ul className="grid grid-cols-4 gap-2">
                {content.links.map(({ label, href, icon: Icon, tone }) => (
                  <li key={label}>
                    <Link href={href} className="flex flex-col items-center gap-2 px-1 text-center text-[11.5px] font-medium hover:underline">
                      <span className={cn('grid h-12 w-12 place-items-center rounded-2xl', TONE[tone])}><Icon size={18} /></span>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </motion.div>
    </MotionConfig>
  )
}

/** A ring of the month's supply around the days left, beside the name and dose. */
function Medicine({ item }: { item: Person }) {
  const percent = Math.min(100, item.percent ?? 0)
  return (
    <li>
      <Link href={item.href} aria-label={`${item.name}, ${item.detail}, ${item.foot}`}
        className="flex items-center gap-3.5 rounded-2xl bg-surface-2/50 px-4 py-3.5 transition-[transform,background-color] duration-200 ease-out hover:bg-mint/60 motion-safe:hover:scale-[1.03]">
        <span className="relative h-12 w-12 shrink-0">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="18" cy="18" r="16" fill="none" strokeWidth="2.5" className="stroke-line" />
            <circle cx="18" cy="18" r="16" fill="none" strokeWidth="2.5" strokeLinecap="round" pathLength={100} strokeDasharray={`${percent} 100`} className="stroke-forest-3" />
          </svg>
          <span className="absolute inset-0 grid place-content-center text-[13px] font-semibold tabular-nums">{parseInt(item.foot)}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold tracking-[-0.01em]">{item.name}</span>
          <span className="mt-0.5 block truncate text-[12px] text-fg-subtle">{item.detail} · days left</span>
        </span>
        <ChevronRight size={15} className="shrink-0 text-fg-subtle" aria-hidden />
      </Link>
    </li>
  )
}

function Heading({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-[16px] font-semibold tracking-[-0.01em]">{title}</h2>
      {href && <Link href={href} className="flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-forest-3">View all <ArrowRight size={13} /></Link>}
    </div>
  )
}

function Ring({ parts, share, caption }: { parts: Content['progress']['parts']; share: number; caption: string }) {
  const total = parts.reduce((n, p) => n + p.value, 0) || 1
  let offset = 0
  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg viewBox="0 0 42 42" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="21" cy="21" r="17" fill="none" className="stroke-surface-2" strokeWidth="4.5" />
        {parts.map((p) => {
          const length = (p.value / total) * 100
          const start = offset
          offset += length
          return length > 0 && <circle key={p.label} cx="21" cy="21" r="17" fill="none" stroke={p.colour} strokeWidth="4.5" pathLength={100} strokeDasharray={`${length} ${100 - length}`} strokeDashoffset={-start} />
        })}
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="text-[26px] font-semibold leading-none tabular-nums">{share}%</span>
        <span className="mt-1 text-[10.5px] text-fg-subtle">{caption}</span>
      </div>
    </div>
  )
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** A month with the booked days marked, and the visits on the chosen day (or the next ones). */
function Diary({ visits, allHref }: { visits: Visit[]; allHref: string }) {
  const sorted = [...visits].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
  const [today, setToday] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const [month, setMonth] = useState<Date | null>(null)
  useEffect(() => setToday(iso(new Date())), [])

  // Open on the month of the next booking, or of the last one if they are all past.
  const anchor = sorted.find((v) => v.date >= today) ?? sorted[sorted.length - 1]
  const shown = month ?? new Date(`${(anchor?.date ?? (today || '2000-01-01')).slice(0, 7)}-01T00:00`)
  const first = new Date(shown.getFullYear(), shown.getMonth(), 1)
  const days = Array.from({ length: 42 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay() + i))
  const weeks = days[35].getMonth() === first.getMonth() ? 42 : 35
  const step = (by: number) => { setMonth(new Date(first.getFullYear(), first.getMonth() + by, 1)); setPicked(null) }
  const list = picked ? sorted.filter((v) => v.date === picked) : sorted.slice(0, 3)
  const arrow = 'grid h-7 w-7 place-items-center rounded-md hover:bg-surface-2'

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[16px] font-semibold">{first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h2>
        <span className="flex gap-1">
          <button onClick={() => step(-1)} aria-label="Previous month" className={arrow}><ChevronLeft size={16} /></button>
          <button onClick={() => step(1)} aria-label="Next month" className={arrow}><ChevronRight size={16} /></button>
        </span>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <span key={d} className="pb-1 text-[11px] font-semibold text-fg-subtle">{d}</span>)}
        {days.slice(0, weeks).map((d) => {
          const key = iso(d)
          const has = sorted.some((v) => v.date === key)
          return (
            <button key={key} onClick={() => setPicked(picked === key ? null : key)} aria-pressed={picked === key} aria-label={`${d.toDateString()}${has ? ', has visits' : ''}`}
              className={cn('mx-auto grid h-8 w-8 place-items-center rounded-full text-[12.5px] tabular-nums hover:bg-surface-2',
                d.getMonth() !== first.getMonth() && 'text-fg-subtle/50', has && 'bg-mint font-bold text-forest-3', key === today && 'ring-1 ring-forest-3',
                picked === key && 'bg-forest text-white hover:bg-forest')}>
              {d.getDate()}
            </button>
          )
        })}
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <Heading title={picked ? 'Visits that day' : 'Booked visits'} href={allHref} />
        {!list.length && <p className="py-4 text-center text-[13px] text-fg-subtle">No visits.</p>}
        <ul className="divide-y divide-line">
          {list.map((v) => (
            <li key={v.id}>
              <Link href={v.href} className="flex items-center gap-3 py-3">
                <span className={cn('grid h-11 w-11 shrink-0 place-content-center rounded-2xl text-center', v.video ? TONE.sky : TONE.green)}>
                  <span className="block text-[15px] font-bold leading-none">{Number(v.date.slice(8))}</span>
                  <span className="mt-0.5 block text-[10px] font-semibold">{new Date(`${v.date}T00:00`).toLocaleDateString('en-GB', { month: 'short' })}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold">{v.title}</span>
                  <span className="block truncate text-[11.5px] text-fg-subtle">{v.detail}</span>
                  <span className="block text-[11.5px] text-fg-subtle">{v.time}</span>
                </span>
                <ChevronRight size={15} className="shrink-0 text-fg-subtle" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
