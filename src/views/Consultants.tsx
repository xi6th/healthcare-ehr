import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Clock, CheckCircle, AlertTriangle, UserPlus, ArrowRight } from 'lucide-react';
import { queueItems, patients } from '@/data/mock';
export function Consultants() {
  const criticalCases = patients.filter(p => p.status === 'Critical');
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Consultant Portal
          </h1>
          <p className="text-slate-500 text-sm">
            Specialist reviews and cross-department cases
          </p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Available
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Queue & Requests */}
        <div className="xl:col-span-2 space-y-6">
          {/* Priority Queue */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Review Queue
              </h2>
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-bold">
                {queueItems.length} Pending
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {queueItems.map(item => <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-12 rounded-full ${item.priority === 'High' ? 'bg-red-500' : item.priority === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {item.patientName}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {item.requestType} •{' '}
                        <span className="text-slate-400">
                          Req by {item.requester}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs font-medium text-slate-500">
                        Waited
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {item.timeWaited}
                      </p>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Review
                    </button>
                  </div>
                </div>)}
            </div>
          </div>

          {/* Critical Cases Overview */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Critical Cases (Cross-Department)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
              {criticalCases.map(patient => <div key={patient.id} className="border border-red-100 bg-red-50/50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900">{patient.name}</h3>
                    <span className="bg-red-200 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      CRITICAL
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">
                    {patient.condition}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                    <span>{patient.department}</span>
                    <span>•</span>
                    <span>{patient.attendingPhysician}</span>
                  </div>
                  <button className="w-full bg-white border border-red-200 text-red-600 hover:bg-red-50 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                    Open Case <ArrowRight className="w-3 h-3" />
                  </button>
                </div>)}
            </div>
          </div>
        </div>

        {/* Right Column: Stats & Availability */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-lg mb-4">My Availability</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Today</span>
                <span className="font-medium text-green-400">On Call</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Tomorrow</span>
                <span className="font-medium">09:00 - 17:00</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-sm font-medium transition-colors">
              Update Schedule
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">
              Department Load
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Cardiology</span>
                  <span className="text-slate-500">85%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{
                  width: '85%'
                }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Neurology</span>
                  <span className="text-slate-500">42%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{
                  width: '42%'
                }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Oncology</span>
                  <span className="text-slate-500">60%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-rose-500 h-2 rounded-full" style={{
                  width: '60%'
                }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}