import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { chartData } from '@/data/mock';
export function VitalsChart() {
  return <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Vitals Trends</h3>
        <select className="text-sm border-slate-200 rounded-md text-slate-500 focus:ring-slate-500 focus:border-slate-500">
          <option>Last 6 Hours</option>
          <option>Last 24 Hours</option>
          <option>Last Week</option>
        </select>
      </div>
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{
          top: 10,
          right: 10,
          left: -20,
          bottom: 0
        }}>
            <defs>
              <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{
            fill: '#94a3b8',
            fontSize: 12
          }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{
            fill: '#94a3b8',
            fontSize: 12
          }} />
            <Tooltip contentStyle={{
            borderRadius: '8px',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }} itemStyle={{
            color: '#475569',
            fontSize: '12px'
          }} />
            <Area type="monotone" dataKey="hr" stroke="#64748b" strokeWidth={2} fillOpacity={1} fill="url(#colorHr)" name="Heart Rate" />
            <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2} dot={false} name="Temp" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>;
}