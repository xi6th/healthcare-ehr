'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Users, Activity, Calendar, Heart, Syringe, Pill, Clock, CheckCircle } from 'lucide-react'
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

export function NurseDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [selectedUnit, setSelectedUnit] = useState('all')

  const stats = [
    { label: 'Assigned Patients', value: '18', change: 'Active', icon: Users, color: 'blue' },
    { label: 'Vitals to Check', value: '7', change: 'Due', icon: Activity, color: 'amber' },
    { label: 'Medications Due', value: '12', change: 'Next 2hr', icon: Pill, color: 'purple' },
    { label: 'Tasks Completed', value: '24', change: '+8', icon: CheckCircle, color: 'green' },
  ]

  const vitalsRound = [
    { id: 1, patient: 'Sarah Jenkins', room: '201', lastVitals: '2h ago', priority: 'high', status: 'pending' },
    { id: 2, patient: 'Michael Chen', room: '203', lastVitals: '1h ago', priority: 'normal', status: 'pending' },
    { id: 3, patient: 'Emma Wilson', room: '205', lastVitals: '30m ago', priority: 'normal', status: 'completed' },
    { id: 4, patient: 'James Rodriguez', room: '207', lastVitals: '3h ago', priority: 'urgent', status: 'pending' },
  ]

  const medications = [
    { id: 1, patient: 'Sarah Jenkins', medication: 'Metformin 500mg', time: '09:00 AM', status: 'due' },
    { id: 2, patient: 'Michael Chen', medication: 'Lisinopril 10mg', time: '09:00 AM', status: 'given' },
    { id: 3, patient: 'Emma Wilson', medication: 'Albuterol Inhaler', time: '10:00 AM', status: 'pending' },
    { id: 4, patient: 'James Rodriguez', medication: 'Insulin Glargine', time: '10:30 AM', status: 'pending' },
  ]

  const tasks = [
    { id: 1, task: 'Change IV bag for Room 201', priority: 'high', time: 'Now' },
    { id: 2, task: 'Discharge prep for Room 205', priority: 'medium', time: '11:00 AM' },
    { id: 3, task: 'Patient education - Diabetes', priority: 'low', time: '02:00 PM' },
    { id: 4, task: 'Update care plan for Room 207', priority: 'high', time: 'Today' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Nurse Portal"
        description={`Welcome back, ${user?.name}`}
        actions={
          <div className="w-44">
            <Select aria-label="Period or unit" value={selectedUnit} onChange={(e) => setSelectedUnit(e.target.value)}>
              <option value="all">All Units</option>
              <option value="icu">ICU</option>
              <option value="emergency">Emergency</option>
              <option value="general">General Ward</option>
            </Select>
          </div>
        }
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vitals Round */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">Vitals Round</h2>
            <span className="text-sm text-fg-muted">{vitalsRound.filter(v => v.status === 'pending').length} pending</span>
          </div>
          <div className="space-y-3">
            {vitalsRound.map((vital) => (
              <div key={vital.id} className={`flex items-center gap-4 p-3 border rounded-lg ${
                vital.priority === 'urgent' ? 'border-rose/25 bg-rose-soft' :
                vital.priority === 'high' ? 'border-amber/25 bg-amber-soft' :
                'border-line'
              }`}>
                <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center font-bold text-fg">
                  {vital.room}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{vital.patient}</p>
                  <p className="text-xs text-fg-muted">Last: {vital.lastVitals}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  vital.priority === 'urgent' ? 'bg-rose-soft text-rose' :
                  vital.priority === 'high' ? 'bg-amber-soft text-amber' :
                  'bg-surface-2 text-fg'
                }`}>
                  {vital.priority}
                </span>
                {vital.status === 'completed' ? (
                  <CheckCircle className="w-5 h-5 text-forest-3" />
                ) : (
                  <button className="text-forest-3 hover:text-forest-3 text-sm font-medium">
                    Check
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Medications */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">Medication Schedule</h2>
            <span className="text-sm text-fg-muted">{medications.filter(m => m.status === 'due' || m.status === 'pending').length} due</span>
          </div>
          <div className="space-y-3">
            {medications.map((med) => (
              <div key={med.id} className={`flex items-center gap-4 p-3 border rounded-lg ${
                med.status === 'given' ? 'border-forest-3/25 bg-mint' : 'border-line'
              }`}>
                <div className="w-12 h-12 rounded-lg bg-sky-soft flex items-center justify-center">
                  <Pill className="w-6 h-6 text-sky" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{med.patient}</p>
                  <p className="text-sm text-fg-muted">{med.medication}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-fg">{med.time}</p>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    med.status === 'given' ? 'bg-mint text-forest-3' :
                    med.status === 'due' ? 'bg-amber-soft text-amber' :
                    'bg-surface-2 text-fg'
                  }`}>
                    {med.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks */}
      <div className="bg-surface rounded-xl border border-line p-6">
        <h2 className="text-lg font-semibold text-fg mb-6">Nursing Tasks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tasks.map((task) => (
            <div key={task.id} className={`p-4 rounded-lg border ${
              task.priority === 'high' ? 'border-rose/25 bg-rose-soft' :
              task.priority === 'medium' ? 'border-amber/25 bg-amber-soft' :
              'border-line'
            }`}>
              <div className="flex items-start gap-2 mb-2">
                <Clock className={`w-4 h-4 mt-0.5 ${
                  task.priority === 'high' ? 'text-rose' :
                  task.priority === 'medium' ? 'text-amber' :
                  'text-fg-muted'
                }`} />
                <span className={`text-xs font-medium ${
                  task.priority === 'high' ? 'text-rose' :
                  task.priority === 'medium' ? 'text-amber' :
                  'text-fg'
                }`}>
                  {task.priority}
                </span>
              </div>
              <p className="text-sm font-medium text-fg mb-1">{task.task}</p>
              <p className="text-xs text-fg-muted">{task.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-forest rounded-xl p-6 text-white">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button onClick={() => router.push('/vitals')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
            <Activity className="w-6 h-6 mb-2" />
            <p className="font-medium">Record Vitals</p>
          </button>
          <button onClick={() => router.push('/patients')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
            <Users className="w-6 h-6 mb-2" />
            <p className="font-medium">View Patients</p>
          </button>
          <button onClick={() => router.push('/e-prescribing')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
            <Pill className="w-6 h-6 mb-2" />
            <p className="font-medium">Medications</p>
          </button>
          <button onClick={() => router.push('/clinical-notes')} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-left transition-all">
            <Heart className="w-6 h-6 mb-2" />
            <p className="font-medium">Care Notes</p>
          </button>
        </div>
      </div>
    </div>
  )
}
