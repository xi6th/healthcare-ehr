'use client'

import { useState } from 'react'
import { Activity, Pill, ClipboardList, Users } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useMonitoring } from '@/contexts/MonitoringContext'
import { Action, Badge, Bars, DashboardShell, Gauge, Item, List, LiveHeart, Panel, PersonAvatar, Reminder, Stat, StatRow, Tile } from '@/components/ui/dashboard'
import { PressureRange } from '@/components/ui/features'
import { Trends } from '@/components/ui/trends'
import { HeartTrend } from '@/components/ui/charts'
import { Select } from '@/components/ui/Field'

export function NurseDashboard() {
  const { user } = useAuth()
  const { patients: all, orders } = useMonitoring()
  const [unit, setUnit] = useState('All units')

  const departments = Array.from(new Set(all.map((p) => p.department))).sort()
  const patients = unit === 'All units' ? all : all.filter((p) => p.department === unit)
  const ids = new Set(patients.map((p) => p.id))
  const meds = patients.flatMap((p) => (p.medications ?? []).filter((m) => m.status === 'Active').map((m) => ({ ...m, patient: p })))
  const tasks = orders.filter((o) => ids.has(o.patientId) && (o.status === 'Pending' || o.status === 'In Progress'))
  const rank = { Critical: 0, Monitoring: 1, Stable: 2 }
  const round = [...patients].sort((a, b) => rank[a.status] - rank[b.status])
  const first = round[0]

  return (
    <DashboardShell
      title="Ward overview"
      subtitle={user ? `Welcome back, ${user.name}. Here is your ward.` : 'Nursing overview'}
      actions={<>
        <div className="w-48">
          <Select aria-label="Unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
            {['All units', ...departments].map((d) => <option key={d} value={d}>{d}</option>)}
          </Select>
        </div>
        <Action href="/vitals" primary icon={<Activity size={15} />}>Live vitals</Action>
        <Action href="/clinical-notes">Care note</Action>
      </>}
    >
      <StatRow>
        <Stat featured label="Patients" icon={Users} value={patients.length} note={`${patients.filter((p) => p.admissionStatus === 'ICU' || p.admissionStatus === 'Hospitalized').length} admitted`} href="/patients" />
        <Stat label="On monitoring" icon={Activity} spark={patients.map((p) => p.vitals.hr)} value={patients.filter((p) => p.isMonitored).length} note="Live vitals feed" href="/vitals" />
        <Stat label="Active medicines" icon={Pill} value={meds.length} note="Across these patients" href="/patients" />
        <Stat label="Open orders" icon={ClipboardList} value={tasks.length} note={`${tasks.filter((o) => o.priority !== 'Routine').length} urgent or STAT`} href="/orders" />
      </StatRow>

      <div className="grid gap-4 lg:grid-cols-12">
        <HeartTrend patients={patients} className="lg:col-span-7" />
        <PressureRange patients={patients} className="lg:col-span-5" />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Panel title="Heart rate by patient" className="lg:col-span-6">
          <Bars data={patients.slice(0, 7).map((p) => ({ label: p.name.split(' ')[0], value: Math.round(p.vitals?.hr ?? 0) }))} />
        </Panel>
        <Reminder
          title="Check first"
          heading={first?.name ?? 'No patients'}
          detail={first ? `${first.status} · SpO₂ ${Math.round(first.vitals?.spo2 ?? 0)}% · BP ${first.vitals?.bp}` : 'No one in this unit.'}
          href={first ? `/patients/${first.id}/edit` : '/patients'}
          action="Open chart"
        />
        <Panel title="Medicines" className="lg:col-span-3">
          <List empty="No active medicines.">
            {meds.slice(0, 4).map((m) => (
              <Item key={`${m.patient.id}-${m.id}`} href={`/patients/${m.patient.id}/edit`} lead={<Tile tone="sky"><Pill size={15} /></Tile>} title={`${m.name} ${m.dosage}`} detail={m.patient.name} />
            ))}
          </List>
        </Panel>

        <Panel title="Vitals round" link={{ href: '/vitals', label: 'Monitor' }} className="lg:col-span-5">
          <List empty="No patients in this unit.">
            {round.slice(0, 4).map((p) => (
              <Item key={p.id} href={`/patients/${p.id}/edit`} lead={<PersonAvatar name={p.name} src={p.photoUrl} />} title={p.name}
                detail={p.vitals ? `BP ${p.vitals.bp} · HR ${Math.round(p.vitals.hr)}` : 'No vitals recorded'}
                end={<Badge tone={p.status === 'Critical' ? 'rose' : p.status === 'Monitoring' ? 'amber' : 'green'}>{p.status}</Badge>} />
            ))}
          </List>
        </Panel>
        <Panel title="Ward condition" className="lg:col-span-4">
          <Gauge caption="Stable" parts={[
            { label: 'Stable', value: patients.filter((p) => p.status === 'Stable').length, tone: 'good' },
            { label: 'Monitoring', value: patients.filter((p) => p.status === 'Monitoring').length, tone: 'warn' },
            { label: 'Critical', value: patients.filter((p) => p.status === 'Critical').length, tone: 'bad' },
          ]} />
        </Panel>
        <LiveHeart patients={patients} className="lg:col-span-3" />
      </div>

      <Trends role="nurse" />
    </DashboardShell>
  )
}
