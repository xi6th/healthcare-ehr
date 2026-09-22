import React from 'react';
import { Patient } from '@/data/mock';
import { Activity, Thermometer, Droplets, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
interface PatientCardProps {
  patient: Patient;
}
export function PatientCard({
  patient
}: PatientCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Stable':
        return 'bg-green-100 text-green-700';
      case 'Critical':
        return 'bg-red-100 text-red-700';
      case 'Monitoring':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };
  return <motion.div whileHover={{
    y: -2,
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
  }} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">
            {patient.name}
          </h3>
          <p className="text-xs text-slate-500">{patient.mrn}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
          {patient.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-500" />
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">
              Heart Rate
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {patient.vitals.hr}{' '}
              <span className="text-xs font-normal text-slate-400">bpm</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-500" />
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">
              BP
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {patient.vitals.bp}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-amber-500" />
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">
              Temp
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {patient.vitals.temp}°F
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-cyan-500" />
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">
              SpO2
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {patient.vitals.spo2}%
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
        <p className="text-xs text-slate-500">
          Condition:{' '}
          <span className="font-medium text-slate-700">
            {patient.condition}
          </span>
        </p>
        <p className="text-xs text-slate-400">
          {patient.gender}, {patient.age}y
        </p>
      </div>
    </motion.div>;
}