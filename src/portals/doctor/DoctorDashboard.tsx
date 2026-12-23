'use client'

import { Plus, TestTube, CalendarCheck, FlaskConical, HeartPulse, Users } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useMonitoring } from '@/contexts/MonitoringContext'
import { Action, Badge, Bars, DashboardShell, Gauge, Item, List, LiveHeart, Panel, PersonAvatar, Reminder, Stat, StatRow, Tile, countBy } from '@/components/ui/dashboard'
import { AppointmentTable, PressureRange } from '@/components/ui/features'
import { Trends } from '@/components/ui/trends'
import { HeartTrend } from '@/components/ui/charts'

export function DoctorDashboard() {
  const { user } = useAuth()
  const { patients, appointments, labResults, orders } = useMonitoring()

  const booked = appointments
    .filter((a) => a.status === 'Scheduled' || a.status === 'Pending Approval')
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
  const critical = patients.filter((p) => p.status === 'Critical')
  const toReview = labResults.filter((l) => l.status !== 'Reviewed')
  const nameOf = (id: string) => patients.find((p) => p.id === id)?.name ?? 'Unknown patient'
  const next = booked[0]

  return (
    <DashboardShell
      title="Insights"
      subtitle={user ? `Welcome back, ${user.name}. Here is your day at a glance.` : 'Clinical overview'}
      actions={<>
        <Action href="/appointments/new" primary icon={<Plus size={15} />}>New appointment</Action>
        <Action href="/orders/new">New order</Action>
      </>}
    >
      <StatRow>
        <Stat featured label="Booked visits" icon={CalendarCheck} spark={['08', '09', '10', '11', '12', '13', '14', '15', '16', '17'].map((h) => appointments.filter((a) => a.time.startsWith(h)).length)} value={booked.length} note={`${booked.filter((a) => a.status === 'Pending Approval').length} awaiting approval`} href="/appointments" />
        <Stat label="Patients" icon={Users} spark={patients.map((p) => p.vitals.hr)} value={patients.length} note={`${patients.filter((p) => p.isMonitored).length} on live monitoring`} href="/patients" />
        <Stat label="Results to review" icon={FlaskConical} spark={countBy(labResults, ['Pending', 'Completed', 'Reviewed'], (l) => l.status).map((d) => d.value)} value={toReview.length} note={`${toReview.filter((l) => l.status === 'Pending').length} still pending`} href="/labs" />
        <Stat label="Critical patients" icon={HeartPulse} spark={patients.map((p) => 100 - p.vitals.spo2)} value={critical.length} note={critical[0]?.name ?? 'None right now'} href="/vitals" />
      </StatRow>

      <div className="grid gap-4 lg:grid-cols-12">
        <HeartTrend patients={patients} className="lg:col-span-7" />
        <PressureRange patients={patients} className="lg:col-span-5" />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Panel title="Orders by type" className="lg:col-span-6">
          <Bars data={countBy(orders, ['Lab', 'Imaging', 'Medication', 'Procedure', 'Consult'], (o) => o.type)} />
        </Panel>
        <Reminder
          title="Next visit"
          heading={next ? `${next.type} with ${next.patientName}` : 'Nothing booked'}
          detail={next ? `${next.date} at ${next.time}` : 'Book a visit to see it here.'}
          href={next ? `/appointments/${next.id}/edit` : '/appointments/new'}
          action={next ? 'Open visit' : 'Book a visit'}
        />
        <Panel title="To review" link={{ href: '/labs', label: 'All' }} className="lg:col-span-3">
          <List empty="Nothing is waiting on you.">
            {toReview.slice(0, 4).map((l) => (
              <Item key={l.id} href={`/labs/${l.id}/edit`} lead={<Tile tone={l.status === 'Pending' ? 'amber' : 'sky'}><TestTube size={15} /></Tile>}
                title={l.testName} detail={nameOf(l.patientId)} />
            ))}
          </List>
        </Panel>

        <Panel title="Patients" link={{ href: '/patients', label: 'View all' }} className="lg:col-span-5">
          <List empty="No patients yet.">
            {[...patients].sort((a, b) => Number(b.status === 'Critical') - Number(a.status === 'Critical')).slice(0, 4).map((p) => (
              <Item key={p.id} href={`/patients/${p.id}/edit`} lead={<PersonAvatar name={p.name} src={p.photoUrl} />} title={p.name} detail={p.condition}
                end={<Badge tone={p.status === 'Critical' ? 'rose' : p.status === 'Monitoring' ? 'amber' : 'green'}>{p.status}</Badge>} />
            ))}
          </List>
        </Panel>
        <Panel title="Patient condition" className="lg:col-span-4">
          <Gauge caption="Stable" parts={[
            { label: 'Stable', value: patients.filter((p) => p.status === 'Stable').length, tone: 'good' },
            { label: 'Monitoring', value: patients.filter((p) => p.status === 'Monitoring').length, tone: 'warn' },
            { label: 'Critical', value: critical.length, tone: 'bad' },
          ]} />
        </Panel>
        <LiveHeart patients={patients} className="lg:col-span-3" />
      </div>

      <AppointmentTable />

      <Trends role="doctor" />
    </DashboardShell>
  )
}
