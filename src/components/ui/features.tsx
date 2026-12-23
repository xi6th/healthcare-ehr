'use client'

/** Richer dashboard pieces: the appointment board, doctor availability, the appointments table and the patient panels. */
import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, CircleCheck, Clock3, Hourglass, Moon, Pill, Search, Sun, Sunrise } from 'lucide-react'

import { useMonitoring } from '@/contexts/MonitoringContext'
import { Badge, Panel, PersonAvatar } from './dashboard'
import { Segmented } from './parts'
import { cn } from '@/lib/utils'
import type { Appointment, Patient } from '@/data/mock'

const byTime = (a: Appointment, b: Appointment) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
const surname = (name: string) => name.trim().split(' ').pop()!.toLowerCase()

const STAGES = [
  { status: 'Pending Approval', label: 'Awaiting approval', icon: Hourglass, head: 'bg-amber-soft text-amber', move: { to: 'Scheduled', label: 'Approve' } },
  { status: 'Scheduled', label: 'Booked', icon: Clock3, head: 'bg-mint text-forest-3', move: { to: 'Completed', label: 'Complete' } },
  { status: 'Completed', label: 'Completed', icon: CircleCheck, head: 'bg-sky-soft text-sky', move: null },
] as const

/** Appointments by stage, as columns or a single list. The button on a card moves it on a stage. */
export function AppointmentBoard({ className }: { className?: string }) {
  const { appointments, patients, updateAppointment } = useMonitoring()
  const [view, setView] = useState<'board' | 'list'>('board')
  const photoOf = (id: string) => patients.find((p) => p.id === id)?.photoUrl

  const row = (a: Appointment) => {
    const move = STAGES.find((s) => s.status === a.status)?.move
    return (
      <li key={a.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2.5">
        <PersonAvatar name={a.patientName} src={photoOf(a.patientId)} />
        <Link href={`/appointments/${a.id}/edit`} className="min-w-0 flex-1 hover:underline">
          <span className="block truncate text-[13px] font-semibold">{a.patientName}</span>
          <span className="block truncate text-[11.5px] text-fg-subtle">{a.time} · {a.specialty}</span>
        </Link>
        {move
          ? <button onClick={() => updateAppointment({ ...a, status: move.to })} className="shrink-0 rounded-md border border-forest-3/50 px-2 py-1 text-[11px] font-semibold hover:bg-mint">{move.label}</button>
          : <ChevronRight size={15} className="shrink-0 text-fg-subtle" aria-hidden />}
      </li>
    )
  }

  return (
    <Panel title="Patient appointment board" className={className}>
      <div className="-mt-12 mb-4 flex justify-end">
        <Segmented value={view} onChange={setView} options={[{ id: 'board', label: 'Board' }, { id: 'list', label: 'List' }]} />
      </div>
      {view === 'board' ? (
        <div className="grid gap-3 md:grid-cols-3">
          {STAGES.map(({ status, label, icon: Icon, head }) => {
            const mine = appointments.filter((a) => a.status === status).sort(byTime)
            return (
              <section key={status} className="min-w-0 rounded-2xl bg-surface-2/60 p-2">
                <h3 className={cn('mb-2 flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-semibold', head)}>
                  <Icon size={15} /> {label} <span className="font-medium opacity-70">({mine.length})</span>
                </h3>
                {mine.length ? <ul className="space-y-2">{mine.slice(0, 4).map(row)}</ul> : <p className="py-8 text-center text-[12px] text-fg-subtle">Nothing here.</p>}
                {mine.length > 4 && <Link href="/appointments" className="mt-2 block text-center text-[12px] font-semibold text-forest-3">View all ({mine.length})</Link>}
              </section>
            )
          })}
        </div>
      ) : (
        <ul className="grid gap-2 md:grid-cols-2">{appointments.filter((a) => a.status !== 'Cancelled').sort(byTime).map(row)}</ul>
      )}
    </Panel>
  )
}

export function DoctorAvailability({ className }: { className?: string }) {
  const { staffMembers, appointments } = useMonitoring()
  const doctors = staffMembers.filter((m) => m.role === 'Doctor')
  return (
    <Panel title="Doctor availability" className={className}>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {doctors.slice(0, 4).map((d) => {
          const next = appointments.filter((a) => a.status === 'Scheduled' && surname(a.doctorName) === surname(d.name)).sort(byTime)[0]
          return (
            <li key={d.id} className="overflow-hidden rounded-2xl border border-line">
              <div className="grid place-items-center bg-surface-2 py-4">
                <PersonAvatar name={d.name} src={d.avatar.replace('w=100&h=100', 'w=200&h=200')} className="h-20 w-20" />
              </div>
              <div className="p-3">
                <p className="truncate text-[13px] font-semibold">{d.name}</p>
                <p className="truncate text-[11.5px] text-fg-subtle">{d.specialty ?? d.department}</p>
                <div className="mt-2"><Badge tone={d.status === 'Active' ? 'green' : d.status === 'On Leave' ? 'amber' : 'neutral'}>{d.status === 'Active' ? 'Available' : d.status}</Badge></div>
                <p className="mt-2 border-t border-line pt-2 text-[11.5px] text-fg-subtle">{next ? `Next booking: ${next.time}` : 'No bookings'}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

export function AppointmentTable({ className }: { className?: string }) {
  const { appointments, patients } = useMonitoring()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'All' | Appointment['status']>('All')
  const shown = appointments
    .filter((a) => status === 'All' || a.status === status)
    .filter((a) => `${a.patientName} ${a.doctorName}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => byTime(b, a))
  const photoOf = (id: string) => patients.find((p) => p.id === id)?.photoUrl
  const field = 'h-9 rounded-lg border border-line bg-surface text-[12.5px]'

  return (
    <Panel title="Recent patient appointments" className={className}>
      <div className="mb-3 flex flex-wrap gap-2">
        <label className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search patient or doctor" aria-label="Search appointments" className={cn(field, 'w-56 pl-9 pr-3')} />
        </label>
        <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} aria-label="Filter by status" className={cn(field, 'px-2')}>
          {['All', 'Scheduled', 'Pending Approval', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[12.5px]">
          <thead className="bg-surface-2/70 text-[11px] text-fg-subtle">
            <tr>{['Date', 'Patient', 'Doctor', 'Type', 'Status', ''].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {shown.slice(0, 6).map((a) => (
              <tr key={a.id}>
                <td className="whitespace-nowrap px-3 py-2.5 tabular-nums">{a.date} · {a.time}</td>
                <td className="px-3 py-2.5"><span className="flex items-center gap-2 font-semibold"><PersonAvatar name={a.patientName} src={photoOf(a.patientId)} className="h-7 w-7" />{a.patientName}</span></td>
                <td className="px-3 py-2.5">{a.doctorName}</td>
                <td className="px-3 py-2.5">{a.type}</td>
                <td className="px-3 py-2.5"><Badge tone={a.status === 'Scheduled' ? 'green' : a.status === 'Pending Approval' ? 'amber' : a.status === 'Cancelled' ? 'rose' : 'sky'}>{a.status}</Badge></td>
                <td className="px-3 py-2.5 text-right"><Link href={`/appointments/${a.id}/edit`} className="font-semibold text-forest-3 hover:underline">Open</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p className="py-8 text-center text-[13px] text-fg-subtle">No appointments match.</p>}
      </div>
    </Panel>
  )
}

/** Each patient's pressure as a line from diastolic up to systolic. */
export function PressureRange({ patients, className }: { patients: Patient[]; className?: string }) {
  const data = patients.map((p) => {
    const [high, low] = (p.vitals?.bp ?? '').split('/').map(Number)
    return { name: p.name.split(' ')[0], high, low }
  }).filter((d) => d.high && d.low).slice(0, 7)
  const min = 50
  const max = Math.max(160, ...data.map((d) => d.high + 10))
  const at = (v: number) => `${((v - min) / (max - min)) * 100}%`

  return (
    <Panel title="Blood pressure (mmHg)" className={className}>
      <p className="mb-3 text-[12px] text-fg-subtle">Top dot systolic, bottom dot diastolic. 140 or higher is red.</p>
      <div className="flex min-h-52 flex-1 gap-3">
        {data.map((d) => {
          const colour = d.high >= 140 ? 'bg-rose' : 'bg-forest-3'
          return (
            <div key={d.name} className="flex min-w-0 flex-1 flex-col items-center gap-2" title={`${d.name}: ${d.high}/${d.low}`}>
              <div className="relative w-full flex-1">
                <span className={cn('absolute left-1/2 w-[3px] -translate-x-1/2', colour)} style={{ bottom: at(d.low), height: `calc(${at(d.high)} - ${at(d.low)})` }} />
                {[d.high, d.low].map((v, i) => <span key={i} className={cn('absolute left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full', colour)} style={{ bottom: at(v) }} />)}
              </div>
              <span className="text-[11px] font-semibold tabular-nums">{d.high}/{d.low}</span>
              <span className="w-full truncate text-center text-[11px] text-fg-subtle">{d.name}</span>
            </div>
          )
        })}
      </div>
    </Panel>
  )
}

/* The patient panels below show sample information, as the rest of that dashboard does. */

/** One drawing per body system. `ratio` is width over height; `crop` trims the empty label lines. See public/anatomy/CREDITS.md. */
const LAYERS = [
  { id: 'muscles', label: 'Muscles', file: 'muscles.webp', ratio: 500 / 1482, author: 'Julien Bouglé', licence: 'Public domain', page: 'Bougle_whole2_retouched.png' },
  { id: 'skeleton', label: 'Skeleton', file: 'skeleton.svg', ratio: 436 / 842, author: 'Mikael Häggström and LadyofHats', licence: 'Public domain', page: 'Human_skeleton_front_-_no_labels.svg' },
  { id: 'circulation', label: 'Circulation', file: 'circulation.svg', ratio: 371 / 821, author: 'LadyofHats', licence: 'Public domain', page: 'Circulatory_System_no_tags.svg' },
  { id: 'nerves', label: 'Nerves', file: 'nerves.svg', ratio: 272 / 597, author: 'Medium69 and Jmarchn', licence: 'CC BY-SA 4.0', page: 'Nervous_system_diagram_unlabeled.svg' },
  { id: 'digestion', label: 'Digestion', file: 'digestion.svg', ratio: 351 / 821, author: 'Mariana Ruiz and Jmarchn', licence: 'Public domain', page: 'Digestive_system_without_labels.svg' },
  { id: 'breathing', label: 'Breathing', file: 'breathing.svg', ratio: 691 / 934, author: 'Bibi Saint-Pol and Jmarchn', licence: 'CC BY-SA 3.0', page: 'Respiratory_system_complete_no_labels.svg' },
  { id: 'lymph', label: 'Lymph', file: 'lymph.svg', ratio: (1200 * 0.58) / 1650, crop: { width: '172.4%', left: '-34.5%' }, author: 'Termininja', licence: 'CC BY-SA 3.0', page: 'Lymphatic_system.svg' },
] as const

type LayerId = (typeof LAYERS)[number]['id']

/** `at` gives each layer that shows the body part, as [left, top] percentages of the drawing. */
const FINDINGS: { id: string; title: string; text: string; doctor: string; at: Partial<Record<LayerId, [number, number]>> }[] = [
  { id: 'heart', title: 'High blood pressure', text: 'Controlled on Lisinopril. Check it at each visit.', doctor: 'Dr. Sarah Reynolds', at: { muscles: [58, 22], circulation: [60, 28.5] } },
  { id: 'sugar', title: 'Type 2 diabetes', text: 'Treated with Metformin. A1C is checked every three months.', doctor: 'Dr. Michael Chen', at: { muscles: [52, 32], digestion: [62, 62] } },
  { id: 'bone', title: 'Low vitamin D', text: 'Daily supplement. Retest in spring.', doctor: 'Dr. Sarah Reynolds', at: { muscles: [38, 69], skeleton: [43.5, 71] } },
]

export function BodyMap({ className }: { className?: string }) {
  const [active, setActive] = useState(FINDINGS[0].id)
  const [layerId, setLayer] = useState<LayerId>('muscles')
  const layer = LAYERS.find((l) => l.id === layerId)!
  const height = Math.min(440, Math.round(280 / layer.ratio))

  // Choosing a condition the current drawing cannot show goes back to the muscles, which shows them all.
  const choose = (id: string) => {
    setActive(id)
    if (!FINDINGS.find((f) => f.id === id)?.at[layerId]) setLayer('muscles')
  }

  return (
    <Panel title="Your health history (sample)" className={className}>
      <div role="group" aria-label="Body system" className="mb-4 flex flex-wrap gap-1.5">
        {LAYERS.map((l) => (
          <button key={l.id} onClick={() => setLayer(l.id)} aria-pressed={l.id === layerId}
            className={cn('rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition-colors', l.id === layerId ? 'border-forest bg-forest text-white' : 'border-line hover:bg-surface-2')}>
            {l.label}
          </button>
        ))}
      </div>
      <div className="grid flex-1 items-center gap-4 sm:grid-cols-[minmax(0,280px)_1fr]">
        <figure className="flex min-w-0 flex-col items-center rounded-xl bg-white p-2">
          <div className="flex h-[440px] items-center">
            <div className="relative" style={{ height, width: Math.round(height * layer.ratio) }}>
              <div className="h-full w-full overflow-hidden">
                <img src={`/anatomy/${layer.file}`} alt={`${layer.label}: drawing of the human body`} className="relative h-full max-w-none"
                  style={'crop' in layer ? layer.crop : { width: '100%' }} />
              </div>
              {FINDINGS.map((f) => {
                const at = f.at[layerId]
                return at && (
                  <button key={f.id} onClick={() => setActive(f.id)} aria-label={`Show ${f.title}`} style={{ left: `${at[0]}%`, top: `${at[1]}%` }}
                    className="absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center">
                    {active === f.id && <span className="absolute inset-0 rounded-full bg-[#1f7a57]/40 motion-safe:animate-ping" />}
                    <span className={cn('relative h-3.5 w-3.5 rounded-full border-2 border-white shadow', active === f.id ? 'bg-[#0a3527]' : 'bg-[#1f7a57]')} />
                  </button>
                )
              })}
            </div>
          </div>
          <figcaption className="mt-1 text-center text-[10.5px] text-neutral-500">
            <a href={`https://commons.wikimedia.org/wiki/File:${layer.page}`} target="_blank" rel="noreferrer" className="underline">{layer.author}</a> · {layer.licence}
          </figcaption>
        </figure>
        <ul className="space-y-2">
          {FINDINGS.map((f) => (
            <li key={f.id}>
              <button onClick={() => choose(f.id)} aria-pressed={active === f.id} className={cn('w-full rounded-xl border p-3 text-left transition-colors', active === f.id ? 'border-forest-3 bg-mint/50' : 'border-line hover:bg-surface-2')}>
                <span className="block text-[13px] font-semibold">{f.title}</span>
                <span className="mt-0.5 block text-[12px] text-fg-subtle">{f.text}</span>
                <span className="mt-1.5 block text-[11.5px] font-semibold text-forest-3">{f.doctor}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}

const OVERVIEW = {
  Heart: [['Heart rate', '74 bpm', 'Normal'], ['Blood pressure', '124/80', 'Normal'], ['Oxygen', '98%', 'Normal'], ['Cholesterol', '212 mg/dL', 'High']],
  Blood: [['Glucose', '106 mg/dL', 'High'], ['A1C', '6.4%', 'High'], ['Haemoglobin', '14.1 g/dL', 'Normal'], ['White cells', '6.2 K/µL', 'Normal']],
  Body: [['Weight', '80.3 kg', 'Improving'], ['BMI', '26.1', 'High'], ['Temperature', '36.7 °C', 'Normal'], ['Sleep', '6.8 h', 'Low']],
} as const

export function HealthOverview({ className }: { className?: string }) {
  const [tab, setTab] = useState<keyof typeof OVERVIEW>('Heart')
  return (
    <Panel title="Health overview (sample)" className={className}>
      <Segmented value={tab} onChange={setTab} options={(Object.keys(OVERVIEW) as (keyof typeof OVERVIEW)[]).map((k) => ({ id: k, label: k }))} />
      <dl className="mt-3 grid flex-1 grid-cols-2 gap-3">
        {OVERVIEW[tab].map(([name, value, state]) => (
          <div key={name} className="flex flex-col justify-center rounded-xl border border-line p-3">
            <dt className="text-[12px] font-medium text-fg-muted">{name}</dt>
            <dd className="mt-1 text-[24px] font-semibold tracking-[-0.03em] tabular-nums">{value}</dd>
            <dd className="mt-1"><Badge tone={state === 'Normal' || state === 'Improving' ? 'green' : 'amber'}>{state}</Badge></dd>
          </div>
        ))}
      </dl>
    </Panel>
  )
}

export type Visit = { id: number; doctor: string; date: string; time: string; type: string; location: string }

/** A strip of the days booked, then that day's visit. */
export function VisitDays({ visits, className }: { visits: Visit[]; className?: string }) {
  const [active, setActive] = useState(visits[0]?.id)
  const visit = visits.find((v) => v.id === active)
  return (
    <Panel title="Upcoming visits" link={{ href: '/my/visits', label: 'All' }} className={className}>
      <div className="flex gap-2">
        {visits.map((v) => {
          const day = new Date(v.date)
          return (
            <button key={v.id} onClick={() => setActive(v.id)} aria-pressed={v.id === active} className={cn('flex-1 rounded-xl border py-2 text-center transition-colors', v.id === active ? 'border-forest bg-forest text-white' : 'border-line hover:bg-surface-2')}>
              <span className="block text-[18px] font-semibold leading-none">{day.getDate()}</span>
              <span className="mt-1 block text-[11px] opacity-75">{day.toLocaleDateString('en-GB', { month: 'short', weekday: 'short' })}</span>
            </button>
          )
        })}
      </div>
      {visit && (
        <div className="mt-3 flex flex-1 flex-col justify-center rounded-xl border border-line p-3">
          <p className="text-[14px] font-semibold">{visit.type} with {visit.doctor}</p>
          <p className="mt-1 text-[12px] text-fg-subtle">{visit.time} · {visit.location}</p>
        </div>
      )}
    </Panel>
  )
}

const TIMES = [{ label: 'Morning', icon: Sunrise }, { label: 'Afternoon', icon: Sun }, { label: 'Evening', icon: Moon }]

export function Prescriptions({ medicines, className }: {
  medicines: { id: number; name: string; dosage: string; remaining: string; doses: number[] }[]
  className?: string
}) {
  return (
    <Panel title="Your prescriptions" className={className}>
      <ul className="grid gap-3 md:grid-cols-3">
        {medicines.map((m) => (
          <li key={m.id} className="rounded-2xl border border-line p-3">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sky-soft text-sky"><Pill size={15} /></span>
              <p className="min-w-0 flex-1 truncate text-[13px] font-semibold">{m.name}</p>
              <Badge>{m.remaining}</Badge>
            </div>
            <p className="mt-2 text-[12px] text-fg-subtle">{m.dosage}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {TIMES.map(({ label, icon: Icon }, i) => (
                <div key={label} className={cn('rounded-lg py-2 text-center', m.doses[i] ? 'bg-mint text-forest-3' : 'bg-surface-2 text-fg-subtle')}>
                  <Icon size={14} className="mx-auto" aria-hidden />
                  <p className="mt-1 text-[10.5px] font-semibold">{label}</p>
                  <p className="text-[11px]">{m.doses[i] ? `${m.doses[i]} pill` : 'None'}</p>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
