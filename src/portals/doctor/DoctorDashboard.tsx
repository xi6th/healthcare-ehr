'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Users, Calendar, FileText, Activity, Stethoscope, Clock, TrendingUp, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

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
    { label: 'New Patient', icon: Users, path: '/patients/new', color: 'bg-blue-600' },
    { label: 'Schedule Appt', icon: Calendar, path: '/appointments/new', color: 'bg-green-600' },
    { label: 'Prescribe', icon: FileText, path: '/e-prescribing', color: 'bg-purple-600' },
    { label: 'View Labs', icon: Activity, path: '/labs', color: 'bg-amber-600' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Doctor Portal</h1>
          <p className="text-slate-500">Welcome back, Dr. {user?.name?.split(' ')[1] || user?.name}</p>
        </div>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-lg text-sm"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}-50 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : stat.change.startsWith('-') ? 'text-red-600' : 'text-amber-600'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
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
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Today&apos;s Schedule</h2>
            <button onClick={() => router.push('/appointments')} className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {todayAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center gap-4 p-3 border border-slate-200 rounded-lg hover:border-blue-300 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-lg bg-slate-50 flex flex-col items-center justify-center">
                  <span className="text-xs text-slate-500">{apt.time.split(' ')[0]}</span>
                  <span className="text-sm font-semibold text-slate-900">{apt.time.split(' ')[1]}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{apt.patient}</p>
                  <p className="text-sm text-slate-500">{apt.type}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  apt.status === 'completed' ? 'bg-green-50 text-green-600' :
                  apt.status === 'in-progress' ? 'bg-blue-50 text-blue-600' :
                  'bg-slate-50 text-slate-600'
                }`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Patients */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Recent Patients</h2>
            <button onClick={() => router.push('/patients')} className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentPatients.map((patient) => (
              <div key={patient.id} className="flex items-center gap-4 p-3 border border-slate-200 rounded-lg hover:border-blue-300 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                  <span className="text-lg font-semibold text-blue-600">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{patient.name}</p>
                  <p className="text-sm text-slate-500">{patient.condition}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${patient.vitals === 'Stable' ? 'text-green-600' : 'text-amber-600'}`}>
                    {patient.vitals}
                  </p>
                  <p className="text-xs text-slate-500">{patient.lastVisit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Tasks */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-amber-600" />
          <h2 className="text-lg font-semibold text-slate-900">Attention Required</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm font-medium text-slate-900">3 Lab Results</p>
            <p className="text-xs text-slate-500 mt-1">Awaiting your review</p>
            <button onClick={() => router.push('/labs')} className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Review Now →
            </button>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm font-medium text-slate-900">5 Prescriptions</p>
            <p className="text-xs text-slate-500 mt-1">Need to be renewed</p>
            <button onClick={() => router.push('/e-prescribing')} className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              Renew Now →
            </button>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm font-medium text-slate-900">2 Critical Patients</p>
            <p className="text-xs text-slate-500 mt-1">Require immediate attention</p>
            <button onClick={() => router.push('/vitals')} className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              View Vitals →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
