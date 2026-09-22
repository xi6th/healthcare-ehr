import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, Pill, TestTube, FileText, AlertTriangle, Plus, ArrowRight } from 'lucide-react';
import { Patient } from '@/data/mock';
import { AreaChart, Area, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
interface PatientDetailModalProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
}
export function PatientDetailModal({
  patient,
  isOpen,
  onClose
}: PatientDetailModalProps) {
  if (!patient) return null;
  return <AnimatePresence>
      {isOpen && <>
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50" />
          <motion.div initial={{
        x: '100%'
      }} animate={{
        x: 0
      }} exit={{
        x: '100%'
      }} transition={{
        type: 'spring',
        damping: 25,
        stiffness: 200
      }} className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto border-l border-slate-200">
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 p-6 flex justify-between items-start z-10">
              <div className="flex items-center gap-4">
                <img src={patient.photoUrl} alt={patient.name} className="w-16 h-16 rounded-full object-cover border-2 border-slate-100" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {patient.name}
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                      {patient.mrn}
                    </span>
                    <span>•</span>
                    <span>{patient.age} yrs</span>
                    <span>•</span>
                    <span>{patient.gender}</span>
                  </div>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              {/* Quick Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Status
                  </span>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${patient.status === 'Critical' ? 'bg-red-500 animate-pulse' : patient.status === 'Monitoring' ? 'bg-amber-500' : 'bg-green-500'}`} />
                    <span className="font-semibold text-slate-900">
                      {patient.status}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Admission
                  </span>
                  <div className="mt-1 font-semibold text-slate-900">
                    {patient.admissionStatus}
                  </div>
                </div>
              </div>

              {/* Live Vitals Chart */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Live Vitals Trend
                  </h3>
                  <span className="text-xs text-slate-500">Last 24 Hours</span>
                </div>
                <div className="h-64 w-full bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[{
                  time: '00:00',
                  hr: 72,
                  spo2: 98
                }, {
                  time: '04:00',
                  hr: 68,
                  spo2: 99
                }, {
                  time: '08:00',
                  hr: 75,
                  spo2: 97
                }, {
                  time: '12:00',
                  hr: 82,
                  spo2: 98
                }, {
                  time: '16:00',
                  hr: 78,
                  spo2: 96
                }, {
                  time: '20:00',
                  hr: 74,
                  spo2: 98
                }]}>
                      <defs>
                        <linearGradient id="colorHrModal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 12
                  }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 12
                  }} />
                      <Tooltip contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                      <Area type="monotone" dataKey="hr" stroke="#3b82f6" fillOpacity={1} fill="url(#colorHrModal)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xs text-blue-600 font-medium">HR</div>
                    <div className="text-xl font-bold text-slate-900">
                      {patient.vitals.hr}
                    </div>
                  </div>
                  <div className="text-center p-3 bg-cyan-50 rounded-lg">
                    <div className="text-xs text-cyan-600 font-medium">
                      SpO2
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {patient.vitals.spo2}%
                    </div>
                  </div>
                  <div className="text-center p-3 bg-indigo-50 rounded-lg">
                    <div className="text-xs text-indigo-600 font-medium">
                      BP
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {patient.vitals.bp}
                    </div>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-xs text-emerald-600 font-medium">
                      Resp
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {patient.vitals.rr}
                    </div>
                  </div>
                </div>
              </div>

              {/* Medications */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Pill className="w-5 h-5 text-purple-600" />
                    Active Medications
                  </h3>
                  <button className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
                <div className="space-y-3">
                  {patient.medications.map(med => <div key={med.id} className="flex justify-between items-center p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-200 transition-colors">
                      <div>
                        <div className="font-semibold text-slate-900">
                          {med.name}
                        </div>
                        <div className="text-sm text-slate-500">
                          {med.dosage} • {med.frequency}
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Active
                      </span>
                    </div>)}
                </div>
              </div>

              {/* Recent Labs */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <TestTube className="w-5 h-5 text-teal-600" />
                    Recent Labs
                  </h3>
                  <button className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                    View All <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {patient.labResults.length > 0 ? patient.labResults.map(lab => <div key={lab.id} className="flex justify-between items-center p-4 bg-white border border-slate-200 rounded-lg">
                        <div>
                          <div className="font-semibold text-slate-900">
                            {lab.testName}
                          </div>
                          <div className="text-sm text-slate-500">
                            {lab.date}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-medium text-slate-900">
                            {lab.value || '--'}
                          </div>
                          <span className={`text-xs font-medium ${lab.status === 'Completed' ? 'text-green-600' : 'text-amber-600'}`}>
                            {lab.status}
                          </span>
                        </div>
                      </div>) : <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                      No recent lab results
                    </div>}
                </div>
              </div>

              {/* Alerts */}
              {patient.allergies.length > 0 && <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <h3 className="text-red-800 font-bold flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    Allergies & Alerts
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map(allergy => <span key={allergy.id} className="px-3 py-1 bg-white border border-red-200 text-red-700 rounded-full text-sm font-medium shadow-sm">
                        {allergy.allergen} ({allergy.severity})
                      </span>)}
                  </div>
                </div>}
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-6 flex gap-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm">
                Add Clinical Note
              </button>
              <button className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-2.5 rounded-lg font-medium transition-colors">
                Order Labs/Imaging
              </button>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}