import React from 'react';
import { appointments } from '@/data/mock';
import { Clock, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
export function AppointmentCalendar() {
  const getSpecialtyColor = (specialty: string) => {
    switch (specialty) {
      case 'Cardiology':
        return 'bg-blue-50 border-blue-100 text-blue-700';
      case 'Neurology':
        return 'bg-purple-50 border-purple-100 text-purple-700';
      case 'Orthopedics':
        return 'bg-emerald-50 border-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-50 border-slate-100 text-slate-700';
    }
  };
  return <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-800">
          Today&apos;s Schedule
        </h3>
        <button className="text-slate-400 hover:text-slate-600">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        {appointments.map((apt, index) => <motion.div key={apt.id} initial={{
        opacity: 0,
        x: -10
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        delay: index * 0.1
      }} className={`p-3 rounded-lg border flex items-center gap-4 transition-colors hover:bg-opacity-80 cursor-pointer ${getSpecialtyColor(apt.specialty)}`}>
            <div className="flex flex-col items-center min-w-[3rem] px-2 border-r border-current border-opacity-20">
              <span className="text-xs font-semibold opacity-80">
                {apt.time}
              </span>
              <span className="text-[10px] opacity-60">{apt.duration}m</span>
            </div>

            <div className="flex-1">
              <h4 className="font-semibold text-sm">{apt.patientName}</h4>
              <p className="text-xs opacity-80">
                {apt.type} • {apt.specialty}
              </p>
            </div>

            <div className="p-1.5 rounded-full bg-white bg-opacity-40 hover:bg-opacity-60 transition-colors">
              <Clock className="w-4 h-4" />
            </div>
          </motion.div>)}
      </div>

      <button className="w-full mt-4 py-2 text-sm text-slate-500 hover:text-slate-700 font-medium border border-dashed border-slate-200 rounded-lg hover:border-slate-300 transition-colors">
        View Full Calendar
      </button>
    </div>;
}