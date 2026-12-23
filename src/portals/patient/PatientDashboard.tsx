'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar, Pill, FileText, User, Video, Phone, Mail, Bell, Heart, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function PatientDashboard() {
  const { user } = useAuth()
  const router = useRouter()

  const upcomingAppointments = [
    { id: 1, doctor: 'Dr. Sarah Reynolds', date: 'Jan 20, 2026', time: '10:00 AM', type: 'Follow-up', location: 'Clinic' },
    { id: 2, doctor: 'Dr. Michael Chen', date: 'Feb 5, 2026', time: '02:30 PM', type: 'Consultation', location: 'Telemedicine' },
  ]

  const medications = [
    { id: 1, name: 'Metformin 500mg', dosage: 'Twice daily', nextRefill: 'Jan 25, 2026', remaining: '18 days' },
    { id: 2, name: 'Lisinopril 10mg', dosage: 'Once daily', nextRefill: 'Feb 1, 2026', remaining: '25 days' },
    { id: 3, name: 'Vitamin D3 1000IU', dosage: 'Once daily', nextRefill: 'Jan 30, 2026', remaining: '20 days' },
  ]

  const recentLabResults = [
    { id: 1, test: 'Complete Blood Count', date: 'Jan 10, 2026', status: 'normal' },
    { id: 2, test: 'Lipid Panel', date: 'Jan 10, 2026', status: 'review' },
    { id: 3, test: 'A1C', date: 'Dec 15, 2025', status: 'normal' },
  ]

  const healthReminders = [
    { id: 1, type: 'medication', message: 'Take evening medication at 8:00 PM', time: 'Daily' },
    { id: 2, type: 'appointment', message: 'Upcoming appointment in 3 days', time: 'Jan 20, 2026' },
    { id: 3, type: 'refill', message: 'Metformin refill due soon', time: '7 days' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-forest rounded-xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user?.name}</h1>
            <p className="text-white/80">Your health journey matters to us</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button onClick={() => router.push('/appointments/new')} className="bg-surface rounded-xl border border-line p-4 hover:shadow-md transition-all text-left">
          <Calendar className="w-6 h-6 text-forest-3 mb-2" />
          <p className="font-medium text-fg">Book Visit</p>
          <p className="text-xs text-fg-muted">Schedule appointment</p>
        </button>
        <button onClick={() => router.push('/telemedicine')} className="bg-surface rounded-xl border border-line p-4 hover:shadow-md transition-all text-left">
          <Video className="w-6 h-6 text-forest-3 mb-2" />
          <p className="font-medium text-fg">Telemedicine</p>
          <p className="text-xs text-fg-muted">Video consultation</p>
        </button>
        <button onClick={() => router.push('/messages')} className="bg-surface rounded-xl border border-line p-4 hover:shadow-md transition-all text-left">
          <Mail className="w-6 h-6 text-sky mb-2" />
          <p className="font-medium text-fg">Message Doctor</p>
          <p className="text-xs text-fg-muted">Send message</p>
        </button>
        <button className="bg-surface rounded-xl border border-line p-4 hover:shadow-md transition-all text-left">
          <Phone className="w-6 h-6 text-amber mb-2" />
          <p className="font-medium text-fg">Emergency</p>
          <p className="text-xs text-fg-muted">Call 911</p>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">Upcoming Appointments</h2>
            <button onClick={() => router.push('/appointments')} className="text-sm text-forest-3 hover:text-forest-3 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {upcomingAppointments.map((apt) => (
              <div key={apt.id} className="p-4 border border-line rounded-lg hover:border-forest/25 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-mint flex flex-col items-center justify-center">
                    <Calendar className="w-6 h-6 text-forest-3" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-fg">{apt.doctor}</p>
                    <p className="text-sm text-fg-muted">{apt.type}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-fg-muted">
                      <span>{apt.date}</span>
                      <span>•</span>
                      <span>{apt.time}</span>
                      <span>•</span>
                      <span className={apt.location === 'Telemedicine' ? 'text-forest-3' : ''}>{apt.location}</span>
                    </div>
                  </div>
                  {apt.location === 'Telemedicine' && (
                    <Video className="w-5 h-5 text-forest-3" />
                  )}
                </div>
              </div>
            ))}
            {upcomingAppointments.length === 0 && (
              <div className="text-center py-8 text-fg-muted">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-fg-subtle" />
                <p>No upcoming appointments</p>
                <button
                  onClick={() => router.push('/appointments/new')}
                  className="mt-3 text-forest-3 hover:text-forest-3 font-medium text-sm"
                >
                  Book Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* My Medications */}
        <div className="bg-surface rounded-xl border border-line p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-fg">My Medications</h2>
            <Bell className="w-5 h-5 text-amber" />
          </div>
          <div className="space-y-3">
            {medications.map((med) => (
              <div key={med.id} className="flex items-center gap-4 p-3 border border-line rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-sky-soft flex items-center justify-center">
                  <Pill className="w-6 h-6 text-sky" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-fg">{med.name}</p>
                  <p className="text-sm text-fg-muted">{med.dosage}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${parseInt(med.remaining) < 10 ? 'text-rose' : 'text-fg'}`}>
                    {med.remaining} left
                  </p>
                  <p className="text-xs text-fg-muted">Refill: {med.nextRefill}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Reminders */}
      <div className="bg-amber-soft rounded-xl border border-amber/25 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-6 h-6 text-amber" />
          <h2 className="text-lg font-semibold text-fg">Health Reminders</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {healthReminders.map((reminder) => (
            <div key={reminder.id} className="bg-surface rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                {reminder.type === 'medication' && <Pill className="w-4 h-4 text-sky" />}
                {reminder.type === 'appointment' && <Calendar className="w-4 h-4 text-forest-3" />}
                {reminder.type === 'refill' && <AlertCircle className="w-4 h-4 text-amber" />}
                <span className="text-sm font-medium text-fg capitalize">{reminder.type}</span>
              </div>
              <p className="text-sm text-fg-muted">{reminder.message}</p>
              <p className="text-xs text-fg-muted mt-1">{reminder.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Lab Results */}
      <div className="bg-surface rounded-xl border border-line p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-fg">Recent Lab Results</h2>
          <button className="text-sm text-forest-3 hover:text-forest-3 font-medium">
            View All Results
          </button>
        </div>
        <div className="space-y-3">
          {recentLabResults.map((lab) => (
            <div key={lab.id} className="flex items-center justify-between p-4 border border-line rounded-lg hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-mint flex items-center justify-center">
                  <FileText className="w-5 h-5 text-forest-3" />
                </div>
                <div>
                  <p className="font-medium text-fg">{lab.test}</p>
                  <p className="text-sm text-fg-muted">{lab.date}</p>
                </div>
              </div>
              <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                lab.status === 'normal' ? 'bg-mint text-forest-3' : 'bg-amber-soft text-amber'
              }`}>
                {lab.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-rose-soft rounded-xl border border-rose/25 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-rose" />
            <div>
              <p className="font-semibold text-fg">Need urgent help?</p>
              <p className="text-sm text-fg-muted">Call emergency services or your doctor</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-rose hover:bg-rose/90 text-white rounded-lg text-sm font-medium transition-colors">
              Call 911
            </button>
            <button className="px-4 py-2 bg-surface border border-line hover:bg-surface-2 text-fg rounded-lg text-sm font-medium transition-colors">
              <Phone className="w-4 h-4 inline mr-2" />
              Call Doctor
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
