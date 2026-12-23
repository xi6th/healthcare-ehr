'use client'

import { useState } from 'react'
import { UserPlus, Building2, ClipboardList, KeyRound, Stethoscope, Users } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useMonitoring } from '@/contexts/MonitoringContext'
import { UserManagement } from '@/portals/admin/UserManagement'
import { Action, Badge, Bars, DarkCard, DashboardShell, Gauge, Item, List, Panel, PersonAvatar, Reminder, Stat, StatRow, Tile, countBy } from '@/components/ui/dashboard'
import { AppointmentTable } from '@/components/ui/features'
import { Trends } from '@/components/ui/trends'
import { ColumnChart } from '@/components/ui/charts'
import { Tabs } from '@/components/ui/parts'

export function AdminDashboard() {
  const { user, users } = useAuth()
  const { patients, staffMembers, roles, orders, appointments } = useMonitoring()
  const [activeTab, setActiveTab] = useState<'overview' | 'users'>('overview')

  const withStatus = (s: string) => staffMembers.filter((m) => m.status === s).length
  const roleNames = ['admin', 'doctor', 'nurse', 'receptionist', 'patient']
  const byRole = countBy(users, roleNames, (u) => u.role).map((d) => ({ ...d, label: d.label === 'receptionist' ? 'Reception' : d.label[0].toUpperCase() + d.label.slice(1) }))
  const departments = Array.from(new Set(staffMembers.map((m) => m.department)))

  return (
    <DashboardShell
      title="Administration"
      subtitle={`Welcome back, ${user?.name ?? 'administrator'}. Here is your organisation.`}
      actions={<>
        <Action href="/admin/users/new" primary icon={<UserPlus size={15} />}>Add user</Action>
        <Action href="/settings">Settings</Action>
      </>}
    >
      <Tabs className="border-b border-line" value={activeTab} onChange={setActiveTab} tabs={[{ id: 'overview', label: 'Overview' }, { id: 'users', label: 'User Management' }]} />

      {activeTab === 'users' ? <UserManagement /> : <>
        <StatRow>
          <Stat featured label="User accounts" icon={KeyRound} spark={byRole.map((d) => d.value)} value={users.length} note={`${roles.length} roles defined`} href="/admin/users" />
          <Stat label="Staff" icon={Stethoscope} value={staffMembers.length} note={`${withStatus('Active')} active`} href="/staff" />
          <Stat label="Patients" icon={Users} value={patients.length} note={`${patients.filter((p) => p.status === 'Critical').length} critical`} href="/patients" />
          <Stat label="Open orders" icon={ClipboardList} value={orders.filter((o) => o.status === 'Pending' || o.status === 'In Progress').length} note={`${appointments.length} appointments on file`} href="/orders" />
        </StatRow>

        <div className="grid gap-4 lg:grid-cols-12">
          <ColumnChart title="Orders by type and status" className="lg:col-span-7" stacked
            data={['Lab', 'Imaging', 'Medication', 'Procedure', 'Consult'].map((type) => {
              const of = orders.filter((o) => o.type === type)
              return { label: type, pending: of.filter((o) => o.status === 'Pending').length, progress: of.filter((o) => o.status === 'In Progress').length, done: of.filter((o) => o.status === 'Completed').length }
            })}
            series={[{ key: 'done', label: 'Completed' }, { key: 'pending', label: 'Pending' }, { key: 'progress', label: 'In progress' }]} />
          <ColumnChart title="Patients by department" className="lg:col-span-5" horizontal
            data={Array.from(new Set(patients.map((p) => p.department))).map((d) => ({ label: d, patients: patients.filter((p) => p.department === d).length }))}
            series={[{ key: 'patients', label: 'Patients' }]} />
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <Panel title="Accounts by role" className="lg:col-span-6">
            <Bars data={byRole} />
          </Panel>
          <Reminder title="Access" heading="Review who can do what" detail="Each account's role decides which pages it can open." href="/roles" action="Open roles" />
          <Panel title="Departments" link={{ href: '/staff', label: 'All' }} className="lg:col-span-3">
            <List empty="No departments yet.">
              {departments.slice(0, 4).map((d) => (
                <Item key={d} lead={<Tile><Building2 size={15} /></Tile>} title={d} detail={`${staffMembers.filter((m) => m.department === d).length} on staff`} />
              ))}
            </List>
          </Panel>

          <Panel title="Staff" link={{ href: '/staff', label: 'Directory' }} className="lg:col-span-5">
            <List empty="No staff yet.">
              {staffMembers.slice(0, 4).map((m) => (
                <Item key={m.id} href={`/staff/${m.id}/edit`} lead={<PersonAvatar name={m.name} src={m.avatar} />} title={m.name} detail={`${m.role} · ${m.department}`}
                  end={<Badge tone={m.status === 'Active' ? 'green' : m.status === 'On Leave' ? 'amber' : 'neutral'}>{m.status}</Badge>} />
              ))}
            </List>
          </Panel>
          <Panel title="Staff availability" className="lg:col-span-4">
            <Gauge caption="Active" parts={[
              { label: 'Active', value: withStatus('Active'), tone: 'good' },
              { label: 'On leave', value: withStatus('On Leave'), tone: 'warn' },
              { label: 'Inactive', value: withStatus('Inactive'), tone: 'rest' },
            ]} />
          </Panel>
          <DarkCard title="Critical care" className="lg:col-span-3">
            <p className="text-[44px] font-medium leading-none tabular-nums">{patients.filter((p) => p.status === 'Critical').length}</p>
            <p className="mt-2 text-[12.5px] text-white/65">patients marked critical</p>
            <a href="/vitals" className="mt-4 rounded-lg bg-white px-4 py-2 text-[12.5px] font-semibold text-[#06251a]">Live vitals</a>
          </DarkCard>
        </div>

        <AppointmentTable />

        <Trends role="admin" />
      </>}
    </DashboardShell>
  )
}
