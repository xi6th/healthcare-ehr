'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Users, Calendar, FileText, Activity, Stethoscope, Clock, TrendingUp, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { PageHeader } from '@/components/ui/parts'
import { Select } from '@/components/ui/Field'

const TONES: Record<string, string> = {
  blue: 'bg-mint text-forest-3',
  green: 'bg-mint text-forest-3',
  amber: 'bg-amber-soft text-amber',
  orange: 'bg-amber-soft text-amber',
  yellow: 'bg-amber-soft text-amber',
  red: 'bg-rose-soft text-rose',
  purple: 'bg-sky-soft text-sky',
  emerald: 'bg-mint text-forest-3',
}

export function DoctorDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [selectedPeriod, setSelectedPeriod] = useState('today')

  const stats = [
    { label: 'Today\'s Appointments', value: '12', change: '+3', icon: Calendar, color: 'blue' },
    { label: 'Total Patients', value: '248', change: '+5', icon: Users, color: 'green' },
    { label: 'Pending Reviews', value: '8', change: '-2', icon: FileText, color: 'amber' },
    { label: 'Critical Patients', value: '3', change: 'Alert', icon: AlertCircle, color: 'red' },
  ]

  const todayAppointments = [
    { id: 1, patient: 'Sarah Jenkins', time: '09:00 AM', type: 'Follow-up', status: 'completed' },
    { id: 2, patient: 'Michael Chen', time: '10:30 AM', type: 'Initial Consult', status: 'in-progress' },
    { id: 3, patient: 'Emma Wilson', time: '11:45 AM', type: 'Check-up', status: 'pending' },
    { id: 4, patient: 'James Rodriguez', time: '02:00 PM', type: 'Review', status: 'pending' },
    { id: 5, patient: 'Lisa Thompson', time: '03:30 PM', type: 'Follow-up', status: 'pending' },
  ]

  const recentPatients = [
    { id: 1, name: 'Sarah Jenkins', condition: 'Hypertension', lastVisit: 'Today', vitals: 'Stable' },
    { id: 2, name: 'Michael Chen', condition: 'Diabetes Type 2', lastVisit: 'Today', vitals: 'Monitoring' },
    { id: 3, name: 'Emma Wilson', condition: 'Asthma', lastVisit: 'Yesterday', vitals: 'Stable' },
  ]

  const quickActions = [
    { label: 'New Patient', icon: Users, path: '/patients/new', color: 'bg-forest' },
    { label: 'Schedule Appt', icon: Calendar, path: '/appointments/new', color: 'bg-forest-3' },
    { label: 'Prescribe', icon: FileText, path: '/e-prescribing', color: 'bg-sky' },
    { label: 'View Labs', icon: Activity, path: '/labs', color: 'bg-amber' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctor Portal"
        description={`Welcome back, Dr. ${user?.name?.split(' ')[1] || user?.name}`}
        actions={
          <div className="w-44">
            <Select aria-label="Period or unit" value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </Select>
          </div>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-surface rounded-xl border border-line p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${TONES[stat.color]} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-forest-3' : stat.change.startsWith('-') ? 'text-rose' : 'text-amber'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-fg">{stat.value}</h3>
              <p className="text-fg-muted text-sm mt-1">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-surface rounded-xl border border-line p-6">
        <h2 className="text-lg font-semibold text-fg mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon
            return (
              <button
                key={idx}
                onClick={() => router.push(action.path)}
                className={`${action.color} hover:opacity-90 rounded-lg p-4 text-white text-left transition-all`}
              >
                <Icon className="w-6 h-6 mb-2" />
                <p className="font-medium">{action.label}</p>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">Today&apos;s Schedule</h2>
            <button onClick={() => router.push('/appointments')} className="text-sm text-forest-3 hover:text-forest-3 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {todayAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center gap-4 p-3 border border-line rounded-lg hover:border-forest/25 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-surface-2 flex flex-col items-center justify-center">
                  <span className="text-xs text-fg-muted">{apt.time.split(' ')[0]}</span>
                  <span className="text-sm font-semibold text-fg">{apt.time.split(' ')[1]}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{apt.patient}</p>
                  <p className="text-sm text-fg-muted">{apt.type}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  apt.status === 'completed' ? 'bg-mint text-forest-3' :
                  apt.status === 'in-progress' ? 'bg-mint text-forest-3' :
                  'bg-surface-2 text-fg-muted'
                }`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Patients */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">Recent Patients</h2>
            <button onClick={() => router.push('/patients')} className="text-sm text-forest-3 hover:text-forest-3 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentPatients.map((patient) => (
              <div key={patient.id} className="flex items-center gap-4 p-3 border border-line rounded-lg hover:border-forest/25 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-mint flex items-center justify-center">
                  <span className="text-lg font-semibold text-forest-3">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{patient.name}</p>
                  <p className="text-sm text-fg-muted">{patient.condition}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${patient.vitals === 'Stable' ? 'text-forest-3' : 'text-amber'}`}>
                    {patient.vitals}
                  </p>
                  <p className="text-xs text-fg-muted">{patient.lastVisit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Tasks */}
      <div className="bg-amber-soft rounded-xl border border-amber/25 p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-amber" />
          <h2 className="text-lg font-semibold text-fg">Attention Required</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface rounded-lg p-4">
            <p className="text-sm font-medium text-fg">3 Lab Results</p>
            <p className="text-xs text-fg-muted mt-1">Awaiting your review</p>
            <button onClick={() => router.push('/labs')} className="mt-2 text-sm text-forest-3 hover:text-forest-3 font-medium">
              Review Now →
            </button>
          </div>
          <div className="bg-surface rounded-lg p-4">
            <p className="text-sm font-medium text-fg">5 Prescriptions</p>
            <p className="text-xs text-fg-muted mt-1">Need to be renewed</p>
            <button onClick={() => router.push('/e-prescribing')} className="mt-2 text-sm text-forest-3 hover:text-forest-3 font-medium">
              Renew Now →
            </button>
          </div>
          <div className="bg-surface rounded-lg p-4">
            <p className="text-sm font-medium text-fg">2 Critical Patients</p>
            <p className="text-xs text-fg-muted mt-1">Require immediate attention</p>
            <button onClick={() => router.push('/vitals')} className="mt-2 text-sm text-forest-3 hover:text-forest-3 font-medium">
              View Vitals →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
