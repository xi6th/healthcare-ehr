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
  }} className={`p-6 rounded-xl border transition-all duration-200 ${alert ? 'bg-rose-soft border-rose/25' : 'bg-surface border-line shadow-sm hover:shadow-md'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${alert ? 'bg-rose-soft text-rose' : 'bg-surface-2 text-fg-muted'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${trend === 'up' ? 'bg-mint text-forest-3' : trend === 'down' ? 'bg-amber-soft text-amber' : 'bg-surface-2 text-fg-muted'}`}>
          {trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
          {trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
          {trend === 'neutral' && <Minus className="w-3 h-3" />}
          {change}
        </div>
      </div>
      <h3 className="text-fg-muted text-sm font-medium mb-1">{label}</h3>
      <p className={`text-2xl font-bold ${alert ? 'text-rose' : 'text-fg'}`}>
        {value}
      </p>
    </motion.div>;
}