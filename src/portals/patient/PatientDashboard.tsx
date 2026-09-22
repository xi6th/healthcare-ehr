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
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user?.name}</h1>
            <p className="text-blue-100">Your health journey matters to us</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button onClick={() => router.push('/appointments/new')} className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all text-left">
          <Calendar className="w-6 h-6 text-blue-600 mb-2" />
          <p className="font-medium text-slate-900">Book Visit</p>
          <p className="text-xs text-slate-500">Schedule appointment</p>
        </button>
        <button onClick={() => router.push('/telemedicine')} className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all text-left">
          <Video className="w-6 h-6 text-green-600 mb-2" />
          <p className="font-medium text-slate-900">Telemedicine</p>
          <p className="text-xs text-slate-500">Video consultation</p>
        </button>
        <button onClick={() => router.push('/messages')} className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all text-left">
          <Mail className="w-6 h-6 text-purple-600 mb-2" />
          <p className="font-medium text-slate-900">Message Doctor</p>
          <p className="text-xs text-slate-500">Send message</p>
        </button>
        <button className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all text-left">
          <Phone className="w-6 h-6 text-amber-600 mb-2" />
          <p className="font-medium text-slate-900">Emergency</p>
          <p className="text-xs text-slate-500">Call 911</p>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Upcoming Appointments</h2>
            <button onClick={() => router.push('/appointments')} className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {upcomingAppointments.map((apt) => (
              <div key={apt.id} className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-50 flex flex-col items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{apt.doctor}</p>
                    <p className="text-sm text-slate-600">{apt.type}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      <span>{apt.date}</span>
                      <span>•</span>
                      <span>{apt.time}</span>
                      <span>•</span>
                      <span className={apt.location === 'Telemedicine' ? 'text-green-600' : ''}>{apt.location}</span>
                    </div>
                  </div>
                  {apt.location === 'Telemedicine' && (
                    <Video className="w-5 h-5 text-green-600" />
                  )}
                </div>
              </div>
            ))}
            {upcomingAppointments.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                <p>No upcoming appointments</p>
                <button
                  onClick={() => router.push('/appointments/new')}
                  className="mt-3 text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  Book Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* My Medications */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">My Medications</h2>
            <Bell className="w-5 h-5 text-amber-600" />
          </div>
          <div className="space-y-3">
            {medications.map((med) => (
              <div key={med.id} className="flex items-center gap-4 p-3 border border-slate-200 rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Pill className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{med.name}</p>
                  <p className="text-sm text-slate-500">{med.dosage}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${parseInt(med.remaining) < 10 ? 'text-red-600' : 'text-slate-900'}`}>
                    {med.remaining} left
                  </p>
                  <p className="text-xs text-slate-500">Refill: {med.nextRefill}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Reminders */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-6 h-6 text-amber-600" />
          <h2 className="text-lg font-semibold text-slate-900">Health Reminders</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {healthReminders.map((reminder) => (
            <div key={reminder.id} className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                {reminder.type === 'medication' && <Pill className="w-4 h-4 text-purple-600" />}
                {reminder.type === 'appointment' && <Calendar className="w-4 h-4 text-blue-600" />}
                {reminder.type === 'refill' && <AlertCircle className="w-4 h-4 text-amber-600" />}
                <span className="text-sm font-medium text-slate-900 capitalize">{reminder.type}</span>
              </div>
              <p className="text-sm text-slate-600">{reminder.message}</p>
              <p className="text-xs text-slate-500 mt-1">{reminder.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Lab Results */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Recent Lab Results</h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View All Results
          </button>
        </div>
        <div className="space-y-3">
          {recentLabResults.map((lab) => (
            <div key={lab.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{lab.test}</p>
                  <p className="text-sm text-slate-500">{lab.date}</p>
                </div>
              </div>
              <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                lab.status === 'normal' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {lab.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-red-600" />
            <div>
              <p className="font-semibold text-slate-900">Need urgent help?</p>
              <p className="text-sm text-slate-600">Call emergency services or your doctor</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors">
              Call 911
            </button>
            <button className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-medium transition-colors">
              <Phone className="w-4 h-4 inline mr-2" />
              Call Doctor
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
