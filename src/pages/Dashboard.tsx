import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, Calendar, AlertCircle, Plus, FileText, Stethoscope, Clock, ArrowRight } from 'lucide-react';
import { StatsCard } from '@/components/StatsCard';
import { VitalsChart } from '@/components/VitalsChart';
import { stats, patients, appointments } from '@/data/mock';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { AdminDashboard } from './AdminDashboard';
import { DoctorDashboard } from '@/portals/doctor/DoctorDashboard';
import { NurseDashboard } from '@/portals/nurse/NurseDashboard';
import { ReceptionistDashboard } from '@/portals/receptionist/ReceptionistDashboard';
import { PatientDashboard } from '@/portals/patient/PatientDashboard';

export function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();

  // Route to role-specific dashboard
  if (user?.role === 'admin') {
    return <AdminDashboard />;
  }
  if (user?.role === 'doctor') {
    return <DoctorDashboard />;
  }
  if (user?.role === 'nurse') {
    return <NurseDashboard />;
  }
  if (user?.role === 'receptionist') {
    return <ReceptionistDashboard />;
  }
  if (user?.role === 'patient') {
    return <PatientDashboard />;
  }

  // Default fallback (shouldn't happen with proper auth)
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  const quickActions = [{
    icon: Plus,
    label: 'New Patient',
    path: '/patients',
    color: 'bg-blue-600 text-white'
  }, {
    icon: FileText,
    label: 'Write Note',
    path: '/clinical-notes',
    color: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
  }, {
    icon: Stethoscope,
    label: 'Order Labs',
    path: '/orders',
    color: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
  }, {
    icon: Calendar,
    label: 'Schedule',
    path: '/appointments',
    color: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
  }];
  return <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Welcome & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Good Morning, Dr. Reynolds
          </h1>
          <p className="text-slate-500 text-sm">
            You have 4 critical alerts and 8 appointments today.
          </p>
        </div>
        <div className="flex gap-3">
          {quickActions.map((action, idx) => <button key={idx} onClick={() => router.push(action.path)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm ${action.color}`}>
              <action.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{action.label}</span>
            </button>)}
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => <StatsCard key={index} {...stat} />)}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Vitals Chart Section */}
          <motion.div variants={item} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                Patient Vitals Overview
              </h3>
              <select className="text-sm border-slate-200 rounded-lg text-slate-600 focus:ring-blue-500 focus:border-blue-500">
                <option>Last 24 Hours</option>
                <option>Last Week</option>
              </select>
            </div>
            <div className="h-[300px]">
              <VitalsChart />
            </div>
          </motion.div>

          {/* Recent Patients Table */}
          <motion.div variants={item} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">
                Recent Patients
              </h3>
              <button onClick={() => router.push('/patients')} className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3 font-semibold text-slate-700">
                      Patient
                    </th>
                    <th className="px-6 py-3 font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="px-6 py-3 font-semibold text-slate-700">
                      Last Visit
                    </th>
                    <th className="px-6 py-3 font-semibold text-slate-700 text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {patients.slice(0, 4).map(patient => <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={patient.photoUrl} alt={patient.name} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <p className="font-medium text-slate-900">
                              {patient.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {patient.mrn}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${patient.status === 'Critical' ? 'bg-red-100 text-red-800' : patient.status === 'Monitoring' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                          {patient.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        Today, 9:00 AM
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => router.push(`/patients/${patient.id}/edit`)} className="text-blue-600 hover:text-blue-800 font-medium text-xs">
                          View
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Right Sidebar Column */}
        <div className="space-y-8">
          {/* Upcoming Appointments */}
          <motion.div variants={item} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">Upcoming</h3>
              <button onClick={() => router.push('/appointments')} className="p-1 hover:bg-slate-100 rounded text-slate-400">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {appointments.slice(0, 3).map(apt => <div key={apt.id} className="flex gap-4 items-start p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer" onClick={() => router.push('/appointments')}>
                  <div className="flex-shrink-0 w-12 text-center bg-blue-50 rounded-lg py-2 text-blue-600">
                    <div className="text-xs font-bold uppercase">
                      {new Date(apt.date).toLocaleString('default', {
                    month: 'short'
                  })}
                    </div>
                    <div className="text-lg font-bold">
                      {new Date(apt.date).getDate()}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">
                      {apt.patientName}
                    </h4>
                    <p className="text-xs text-slate-500 mb-1">{apt.type}</p>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="w-3 h-3" /> {apt.time}
                    </div>
                  </div>
                </div>)}
            </div>
          </motion.div>

          {/* Clinical Alerts */}
          <motion.div variants={item} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              Clinical Alerts
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                <p className="text-sm font-medium text-red-800">
                  Critical Lab Value
                </p>
                <p className="text-xs text-red-600 mt-1">
                  Emily Davis: Potassium 6.2 mmol/L
                </p>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                <p className="text-sm font-medium text-amber-800">
                  Medication Interaction
                </p>
                <p className="text-xs text-amber-600 mt-1">
                  Robert Chen: Warfarin + Aspirin
                </p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="text-sm font-medium text-blue-800">
                  New Consult Request
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Cardiology: Sarah Jenkins
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>;
}