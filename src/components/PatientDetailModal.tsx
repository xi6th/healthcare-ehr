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
      }} className="fixed inset-y-0 right-0 w-full max-w-2xl bg-surface shadow-2xl z-50 overflow-y-auto border-l border-line">
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-line p-6 flex justify-between items-start z-10">
              <div className="flex items-center gap-4">
                <img src={patient.photoUrl} alt={patient.name} className="w-16 h-16 rounded-full object-cover border-2 border-line" />
                <div>
                  <h2 className="text-2xl font-bold text-fg">
                    {patient.name}
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-fg-muted">
                    <span className="font-mono bg-surface-2 px-2 py-0.5 rounded text-fg-muted">
                      {patient.mrn}
                    </span>
                    <span>•</span>
                    <span>{patient.age} yrs</span>
                    <span>•</span>
                    <span>{patient.gender}</span>
                  </div>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-surface-2 rounded-full text-fg-subtle hover:text-fg-muted transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              {/* Quick Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-surface-2 rounded-xl border border-line">
                  <span className="text-xs font-medium text-fg-muted uppercase tracking-wider">
                    Status
                  </span>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${patient.status === 'Critical' ? 'bg-rose animate-pulse' : patient.status === 'Monitoring' ? 'bg-amber' : 'bg-forest-3'}`} />
                    <span className="font-semibold text-fg">
                      {patient.status}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-surface-2 rounded-xl border border-line">
                  <span className="text-xs font-medium text-fg-muted uppercase tracking-wider">
                    Admission
                  </span>
                  <div className="mt-1 font-semibold text-fg">
                    {patient.admissionStatus}
                  </div>
                </div>
              </div>

              {/* Live Vitals Chart */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-fg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-forest-3" />
                    Live Vitals Trend
                  </h3>
                  <span className="text-xs text-fg-muted">Last 24 Hours</span>
                </div>
                <div className="h-64 w-full bg-surface rounded-xl border border-line p-4 shadow-sm">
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
                          <stop offset="5%" stopColor="rgb(var(--c-forest-3))" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="rgb(var(--c-forest-3))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgb(var(--c-line))" />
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
                      <Area type="monotone" dataKey="hr" stroke="rgb(var(--c-forest-3))" fillOpacity={1} fill="url(#colorHrModal)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="text-center p-3 bg-mint rounded-lg">
                    <div className="text-xs text-forest-3 font-medium">HR</div>
                    <div className="text-xl font-bold text-fg">
                      {patient.vitals.hr}
                    </div>
                  </div>
                  <div className="text-center p-3 bg-sky-soft rounded-lg">
                    <div className="text-xs text-sky font-medium">
                      SpO2
                    </div>
                    <div className="text-xl font-bold text-fg">
                      {patient.vitals.spo2}%
                    </div>
                  </div>
                  <div className="text-center p-3 bg-mint rounded-lg">
                    <div className="text-xs text-forest-3 font-medium">
                      BP
                    </div>
                    <div className="text-xl font-bold text-fg">
                      {patient.vitals.bp}
                    </div>
                  </div>
                  <div className="text-center p-3 bg-mint rounded-lg">
                    <div className="text-xs text-forest-3 font-medium">
                      Resp
                    </div>
                    <div className="text-xl font-bold text-fg">
                      {patient.vitals.rr}
                    </div>
                  </div>
                </div>
              </div>

              {/* Medications */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-fg flex items-center gap-2">
                    <Pill className="w-5 h-5 text-sky" />
                    Active Medications
                  </h3>
                  <button className="text-sm text-forest-3 font-medium hover:text-forest-3 flex items-center gap-1">
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
                <div className="space-y-3">
                  {patient.medications.map(med => <div key={med.id} className="flex justify-between items-center p-4 bg-surface border border-line rounded-lg hover:border-forest/25 transition-colors">
                      <div>
                        <div className="font-semibold text-fg">
                          {med.name}
                        </div>
                        <div className="text-sm text-fg-muted">
                          {med.dosage} • {med.frequency}
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-mint text-forest-3 text-xs font-medium rounded-full">
                        Active
                      </span>
                    </div>)}
                </div>
              </div>

              {/* Recent Labs */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-fg flex items-center gap-2">
                    <TestTube className="w-5 h-5 text-forest-3" />
                    Recent Labs
                  </h3>
                  <button className="text-sm text-forest-3 font-medium hover:text-forest-3 flex items-center gap-1">
                    View All <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {patient.labResults.length > 0 ? patient.labResults.map(lab => <div key={lab.id} className="flex justify-between items-center p-4 bg-surface border border-line rounded-lg">
                        <div>
                          <div className="font-semibold text-fg">
                            {lab.testName}
                          </div>
                          <div className="text-sm text-fg-muted">
                            {lab.date}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-medium text-fg">
                            {lab.value || '--'}
                          </div>
                          <span className={`text-xs font-medium ${lab.status === 'Completed' ? 'text-forest-3' : 'text-amber'}`}>
                            {lab.status}
                          </span>
                        </div>
                      </div>) : <div className="text-center py-8 text-fg-subtle bg-surface-2 rounded-lg border border-dashed border-line">
                      No recent lab results
                    </div>}
                </div>
              </div>

              {/* Alerts */}
              {patient.allergies.length > 0 && <div className="bg-rose-soft border border-rose/25 rounded-xl p-4">
                  <h3 className="text-rose font-bold flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    Allergies & Alerts
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map(allergy => <span key={allergy.id} className="px-3 py-1 bg-surface border border-rose/25 text-rose rounded-full text-sm font-medium shadow-sm">
                        {allergy.allergen} ({allergy.severity})
                      </span>)}
                  </div>
                </div>}
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 bg-surface border-t border-line p-6 flex gap-4">
              <button className="flex-1 bg-forest hover:bg-forest-2 text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm">
                Add Clinical Note
              </button>
              <button className="flex-1 bg-surface border border-line hover:bg-surface-2 text-fg py-2.5 rounded-lg font-medium transition-colors">
                Order Labs/Imaging
              </button>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}