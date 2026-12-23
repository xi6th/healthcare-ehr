'use client'

import { useEffect, useState } from 'react'
import { Plus, Mail, CalendarCheck, Hourglass, Users } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useMonitoring } from '@/contexts/MonitoringContext'
import { Action, Badge, Bars, DarkCard, DashboardShell, Gauge, Item, List, Panel, Reminder, Stat, StatRow, Tile, countBy } from '@/components/ui/dashboard'
import { AppointmentBoard, DoctorAvailability } from '@/components/ui/features'
import { Trends } from '@/components/ui/trends'
import { ColumnChart } from '@/components/ui/charts'

export function ReceptionistDashboard() {
  const { user } = useAuth()
  const { appointments, patients, messages } = useMonitoring()

  const withStatus = (s: string) => appointments.filter((a) => a.status === s)
  const booked = withStatus('Scheduled').sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
  const pending = withStatus('Pending Approval')
  const unread = messages.filter((m) => !m.read)
  const hours = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17']
  const next = booked[0]

  return (
    <DashboardShell
      title="Front desk"
      subtitle={user ? `Welcome back, ${user.name}. Here is who is coming in.` : 'Reception overview'}
      actions={<>
        <Action href="/appointments/new" primary icon={<Plus size={15} />}>New appointment</Action>
        <Action href="/patients/new">Register patient</Action>
      </>}
    >
      <StatRow>
        <Stat featured label="Booked visits" icon={CalendarCheck} spark={['08', '09', '10', '11', '12', '13', '14', '15', '16', '17'].map((h) => appointments.filter((a) => a.time.startsWith(h)).length)} value={booked.length} note={`${appointments.length} appointments in total`} href="/appointments" />
        <Stat label="Awaiting approval" icon={Hourglass} value={pending.length} note={pending[0]?.patientName ?? 'Nothing waiting'} href="/appointments" />
        <Stat label="Patients" icon={Users} value={patients.length} note="Registered" href="/patients" />
        <Stat label="Unread messages" icon={Mail} value={unread.length} note={`${unread.filter((m) => m.priority === 'Urgent').length} urgent`} href="/messages" />
      </StatRow>

      <div className="grid gap-4 lg:grid-cols-12">
        <AppointmentBoard className="lg:col-span-12" />
        <DoctorAvailability className="lg:col-span-12" />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <ColumnChart title="Appointments by doctor" className="lg:col-span-7" stacked
          data={Array.from(new Set(appointments.map((a) => a.doctorName))).map((d) => {
            const mine = appointments.filter((a) => a.doctorName === d)
            return { label: d, booked: mine.filter((a) => a.status === 'Scheduled').length, pending: mine.filter((a) => a.status === 'Pending Approval').length, completed: mine.filter((a) => a.status === 'Completed').length }
          })}
          series={[{ key: 'booked', label: 'Booked' }, { key: 'pending', label: 'Pending' }, { key: 'completed', label: 'Completed' }]} />
        <ColumnChart title="Minutes booked by specialty" className="lg:col-span-5" horizontal
          data={Array.from(new Set(appointments.map((a) => a.specialty))).map((sp) => ({ label: sp, minutes: appointments.filter((a) => a.specialty === sp && a.status !== 'Cancelled').reduce((n, a) => n + a.duration, 0) }))}
          series={[{ key: 'minutes', label: 'Minutes' }]} />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Panel title="Visits by hour" className="lg:col-span-6">
          <Bars data={countBy(appointments.filter((a) => a.status !== 'Cancelled'), hours, (a) => a.time.slice(0, 2))} />
        </Panel>
        <Reminder
          title="Next arrival"
          heading={next?.patientName ?? 'Nothing booked'}
          detail={next ? `${next.date} at ${next.time} with ${next.doctorName}` : 'Book a visit to see it here.'}
          href={next ? `/appointments/${next.id}/edit` : '/appointments/new'}
          action={next ? 'Open booking' : 'Book a visit'}
        />
        <Panel title="Messages" link={{ href: '/messages', label: 'Inbox' }} className="lg:col-span-3">
          <List empty="No messages.">
            {messages.slice(0, 4).map((m) => (
              <Item key={m.id} href={`/messages/${m.id}`} lead={<Tile tone={m.priority === 'Urgent' ? 'rose' : 'green'}><Mail size={15} /></Tile>} title={m.sender} detail={m.content} />
            ))}
          </List>
        </Panel>

        <Panel title="Appointment status" className="lg:col-span-9">
          <Gauge caption="Booked" parts={[
            { label: 'Booked', value: booked.length, tone: 'good' },
            { label: 'Pending', value: pending.length, tone: 'warn' },
            { label: 'Cancelled', value: withStatus('Cancelled').length, tone: 'bad' },
            { label: 'Completed', value: withStatus('Completed').length, tone: 'rest' },
          ]} />
        </Panel>
        <DarkCard title="Now" className="lg:col-span-3"><Clock /></DarkCard>
      </div>

      <Trends role="reception" />
    </DashboardShell>
  )
}

function Clock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <>
      <p className="font-mono text-[34px] font-medium tracking-[-0.02em] tabular-nums">{now?.toLocaleTimeString('en-GB') ?? '--:--:--'}</p>
      <p className="mt-2 text-[12.5px] text-white/65">{now?.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    </>
  )
}
