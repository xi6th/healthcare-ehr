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
        return 'bg-mint text-forest-3';
      case 'Critical':
        return 'bg-rose-soft text-rose';
      case 'Monitoring':
        return 'bg-amber-soft text-amber';
      default:
        return 'bg-surface-2 text-fg';
    }
  };
  return <motion.div whileHover={{
    y: -2,
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
  }} className="bg-surface p-6 rounded-xl border border-line shadow-sm cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-fg group-hover:text-fg transition-colors">
            {patient.name}
          </h3>
          <p className="text-xs text-fg-muted">{patient.mrn}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
          {patient.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose" />
          <div>
            <p className="text-[10px] text-fg-subtle uppercase tracking-wider">
              Heart Rate
            </p>
            <p className="text-sm font-semibold text-fg">
              {patient.vitals.hr}{' '}
              <span className="text-xs font-normal text-fg-subtle">bpm</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-forest-3" />
          <div>
            <p className="text-[10px] text-fg-subtle uppercase tracking-wider">
              BP
            </p>
            <p className="text-sm font-semibold text-fg">
              {patient.vitals.bp}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-amber" />
          <div>
            <p className="text-[10px] text-fg-subtle uppercase tracking-wider">
              Temp
            </p>
            <p className="text-sm font-semibold text-fg">
              {patient.vitals.temp}°F
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-sky" />
          <div>
            <p className="text-[10px] text-fg-subtle uppercase tracking-wider">
              SpO2
            </p>
            <p className="text-sm font-semibold text-fg">
              {patient.vitals.spo2}%
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-line flex justify-between items-center">
        <p className="text-xs text-fg-muted">
          Condition:{' '}
          <span className="font-medium text-fg">
            {patient.condition}
          </span>
        </p>
        <p className="text-xs text-fg-subtle">
          {patient.gender}, {patient.age}y
        </p>
      </div>
    </motion.div>;
}