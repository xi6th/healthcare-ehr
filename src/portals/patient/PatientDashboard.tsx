'use client'

import { Calendar, Phone, Pill, FileText, CalendarCheck, Hourglass } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { MEDICINES, RESULTS, VISITS } from '@/data/patientSample'
import { Action, Badge, DarkCard, DashboardShell, Item, List, Panel, Stat, StatRow, Tile } from '@/components/ui/dashboard'
import { BodyMap, HealthOverview, Prescriptions, VisitDays } from '@/components/ui/features'
import { Trends } from '@/components/ui/trends'
import { ColumnChart } from '@/components/ui/charts'

export function PatientDashboard() {
  const { user } = useAuth()

  const next = VISITS[0]
  const refill = [...MEDICINES].sort((a, b) => parseInt(a.remaining) - parseInt(b.remaining))[0]

  return (
    <DashboardShell
      title={`Hello, ${user?.name?.split(' ')[0] ?? 'there'}`}
      subtitle="Your visits, medicines and results. This page shows sample information."
      actions={<>
        <Action href="/my/visits" primary icon={<Calendar size={15} />}>My visits</Action>
        <Action href="/my/results">My results</Action>
      </>}
    >
      <StatRow>
        <Stat featured label="Upcoming visits" icon={CalendarCheck} value={VISITS.length} note={`Next on ${next.date}`} href="/my/visits" />
        <Stat label="Medicines" icon={Pill} value={MEDICINES.length} note="Currently prescribed" href="/my/medicines" />
        <Stat label="Days to refill" icon={Hourglass} spark={MEDICINES.map((m) => parseInt(m.remaining))} value={parseInt(refill.remaining)} note={refill.name} href="/my/results" />
        <Stat label="To discuss" icon={FileText} value={RESULTS.filter((l) => l.status !== 'normal').length} note={`${RESULTS.length} recent results`} href="/my/results" />
      </StatRow>

      <div className="grid gap-4 lg:grid-cols-12">
        <BodyMap className="lg:col-span-7" />
        <HealthOverview className="lg:col-span-5" />
        <Prescriptions medicines={MEDICINES} className="lg:col-span-12" />
        <ColumnChart title="Days of medicine left (sample)" className="lg:col-span-8" horizontal
          data={MEDICINES.map((m) => ({ label: m.name, days: parseInt(m.remaining) }))}
          series={[{ key: 'days', label: 'Days' }]} />
        <VisitDays visits={VISITS} className="lg:col-span-4" />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <Panel title="Recent results" className="lg:col-span-9">
          <List empty="No results yet.">
            {RESULTS.map((l) => (
              <Item key={l.id} lead={<Tile><FileText size={15} /></Tile>} title={l.test} detail={l.date}
                end={<Badge tone={l.status === 'normal' ? 'green' : 'amber'}>{l.status === 'normal' ? 'Normal' : 'Discuss'}</Badge>} />
            ))}
          </List>
        </Panel>
        <DarkCard title="Urgent help" className="lg:col-span-3">
          <p className="text-[12.5px] text-white/70">For chest pain, trouble breathing or any emergency, call now.</p>
          <a href="tel:911" className="mt-4 inline-flex h-11 items-center gap-2 rounded-lg bg-rose px-5 text-[13.5px] font-semibold text-white">
            <Phone size={15} /> Call 911
          </a>
        </DarkCard>
      </div>

      <Trends role="patient" />
    </DashboardShell>
  )
}
