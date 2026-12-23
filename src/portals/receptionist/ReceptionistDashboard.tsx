'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar, Clock, Users, Phone, Mail, DollarSign, CheckCircle, XCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { PageHeader } from '@/components/ui/parts'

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

export function ReceptionistDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [view, setView] = useState<'today' | 'upcoming'>('today')

  const stats = [
    { label: 'Today\'s Appointments', value: '24', change: 'On schedule', icon: Calendar, color: 'blue' },
    { label: 'Check-ins Pending', value: '8', change: 'Waiting', icon: Clock, color: 'amber' },
    { label: 'Walk-ins Today', value: '3', change: 'Active', icon: Users, color: 'green' },
    { label: 'Payments Collected', value: '$2,450', change: '+$350', icon: DollarSign, color: 'purple' },
  ]

  const todayAppointments = [
    { id: 1, patient: 'Sarah Jenkins', doctor: 'Dr. Reynolds', time: '09:00 AM', type: 'Follow-up', status: 'checked-in', phone: '(555) 123-4567' },
    { id: 2, patient: 'Michael Chen', doctor: 'Dr. Smith', time: '10:30 AM', type: 'Consultation', status: 'waiting', phone: '(555) 234-5678' },
    { id: 3, patient: 'Emma Wilson', doctor: 'Dr. Reynolds', time: '11:45 AM', type: 'Check-up', status: 'scheduled', phone: '(555) 345-6789' },
    { id: 4, patient: 'James Rodriguez', doctor: 'Dr. Lee', time: '02:00 PM', type: 'Initial', status: 'scheduled', phone: '(555) 456-7890' },
  ]

  const walkIns = [
    { id: 1, patient: 'Lisa Thompson', reason: 'Fever', waitTime: '15 min', priority: 'normal' },
    { id: 2, patient: 'Robert Davis', reason: 'Chest pain', waitTime: '5 min', priority: 'urgent' },
    { id: 3, patient: 'Jennifer White', reason: 'Sprained ankle', waitTime: '25 min', priority: 'normal' },
  ]

  const incomingCalls = [
    { id: 1, from: 'Maria Garcia', reason: 'Reschedule appointment', time: '2 min ago', status: 'new' },
    { id: 2, from: 'Tom Anderson', reason: 'Prescription refill', time: '15 min ago', status: 'pending' },
    { id: 3, from: 'Nancy Brown', reason: 'Lab results inquiry', time: '1 hour ago', status: 'resolved' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reception Portal"
        description={`Welcome back, ${user?.name}`}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-surface rounded-xl border border-line p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${TONES[stat.color]} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-fg">{stat.value}</h3>
                  <p className="text-fg-muted text-sm">{stat.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <div className="lg:col-span-2 bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">Today&apos;s Schedule</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setView('today')}
                className={`px-3 py-1 text-sm rounded-lg ${view === 'today' ? 'bg-forest text-white' : 'text-fg-muted hover:bg-surface-2'}`}
              >
                Today
              </button>
              <button
                onClick={() => setView('upcoming')}
                className={`px-3 py-1 text-sm rounded-lg ${view === 'upcoming' ? 'bg-forest text-white' : 'text-fg-muted hover:bg-surface-2'}`}
              >
                Upcoming
              </button>
            </div>
          </div>
          <div className="space-y-3">
            {todayAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center gap-4 p-4 border border-line rounded-lg hover:shadow-md transition-all">
                <div className="w-16 h-16 rounded-lg bg-surface-2 flex flex-col items-center justify-center">
                  <span className="text-xs text-fg-muted">{apt.time.split(' ')[0]}</span>
                  <span className="text-lg font-bold text-fg">{apt.time.split(' ')[1]}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{apt.patient}</p>
                  <p className="text-sm text-fg-muted">{apt.doctor} • {apt.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    apt.status === 'checked-in' ? 'bg-mint text-forest-3' :
                    apt.status === 'waiting' ? 'bg-amber-soft text-amber' :
                    'bg-surface-2 text-fg'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-surface-2 rounded-lg" title="Call">
                    <Phone className="w-4 h-4 text-fg-muted" />
                  </button>
                  <button className="p-2 hover:bg-surface-2 rounded-lg" title="Email">
                    <Mail className="w-4 h-4 text-fg-muted" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Walk-ins */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <h2 className="text-lg font-semibold text-fg mb-6">Walk-ins</h2>
          <div className="space-y-3">
            {walkIns.map((walkIn) => (
              <div key={walkIn.id} className={`p-4 border rounded-lg ${
                walkIn.priority === 'urgent' ? 'border-rose/25 bg-rose-soft' : 'border-line'
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-fg">{walkIn.patient}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    walkIn.priority === 'urgent' ? 'bg-rose-soft text-rose' : 'bg-surface-2 text-fg'
                  }`}>
                    {walkIn.priority}
                  </span>
                </div>
                <p className="text-sm text-fg-muted mb-2">{walkIn.reason}</p>
                <p className="text-xs text-fg-muted">Wait time: {walkIn.waitTime}</p>
              </div>
            ))}
          </div>
          <button onClick={() => router.push('/appointments/new')} className="w-full mt-4 py-2 bg-forest hover:bg-forest-2 text-white rounded-lg text-sm font-medium transition-colors">
            + Add Walk-in
          </button>
        </div>
      </div>

      {/* Communications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incoming Calls/Messages */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <h2 className="text-lg font-semibold text-fg mb-6">Recent Communications</h2>
          <div className="space-y-3">
            {incomingCalls.map((call) => (
              <div key={call.id} className="flex items-center gap-4 p-3 border border-line rounded-lg">
                <div className="w-10 h-10 rounded-full bg-mint flex items-center justify-center">
                  <Phone className="w-5 h-5 text-forest-3" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{call.from}</p>
                  <p className="text-sm text-fg-muted">{call.reason}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-fg-muted">{call.time}</p>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    call.status === 'new' ? 'bg-mint text-forest-3' :
                    call.status === 'pending' ? 'bg-amber-soft text-amber' :
                    'bg-mint text-forest-3'
                  }`}>
                    {call.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-forest rounded-xl p-6 text-white">
          <h2 className="text-lg font-semibold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => router.push('/appointments/new')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
              <Calendar className="w-6 h-6 mb-2" />
              <p className="font-medium">New Appointment</p>
              <p className="text-xs text-white/80">Schedule visit</p>
            </button>
            <button onClick={() => router.push('/patients/new')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
              <Users className="w-6 h-6 mb-2" />
              <p className="font-medium">Register Patient</p>
              <p className="text-xs text-white/80">New patient</p>
            </button>
            <button onClick={() => router.push('/billing')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
              <DollarSign className="w-6 h-6 mb-2" />
              <p className="font-medium">Process Payment</p>
              <p className="text-xs text-white/80">Billing</p>
            </button>
            <button onClick={() => router.push('/messages')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
              <Mail className="w-6 h-6 mb-2" />
              <p className="font-medium">Send Message</p>
              <p className="text-xs text-white/80">Communications</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
