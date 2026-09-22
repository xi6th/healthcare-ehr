import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
interface StatsCardProps {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  trend: 'up' | 'down' | 'neutral';
  alert?: boolean;
}
export function StatsCard({
  label,
  value,
  change,
  icon: Icon,
  trend,
  alert
}: StatsCardProps) {
  return <motion.div whileHover={{
    y: -2
  }} className={`p-6 rounded-xl border transition-all duration-200 ${alert ? 'bg-red-50 border-red-100' : 'bg-white border-slate-100 shadow-sm hover:shadow-md'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${alert ? 'bg-red-100 text-red-600' : 'bg-slate-50 text-slate-600'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${trend === 'up' ? 'bg-green-100 text-green-700' : trend === 'down' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
          {trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
          {trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
          {trend === 'neutral' && <Minus className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <h3 className="text-slate-500 text-sm font-medium mb-1">{label}</h3>
      <p className={`text-2xl font-bold ${alert ? 'text-red-700' : 'text-slate-900'}`}>
        {value}
      </p>
    </motion.div>;
}