import React from 'react';
import { BarChart2, TrendingUp, Users, Activity, Clock, Download } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend } from 'recharts';
const admissionData = [{
  month: 'Jan',
  admissions: 120,
  discharges: 110
}, {
  month: 'Feb',
  admissions: 132,
  discharges: 125
}, {
  month: 'Mar',
  admissions: 145,
  discharges: 130
}, {
  month: 'Apr',
  admissions: 160,
  discharges: 155
}, {
  month: 'May',
  admissions: 150,
  discharges: 148
}, {
  month: 'Jun',
  admissions: 170,
  discharges: 165
}];
const riskData = [{
  level: 'Low',
  count: 450
}, {
  level: 'Medium',
  count: 200
}, {
  level: 'High',
  count: 85
}, {
  level: 'Critical',
  count: 25
}];import { PageHeader } from '@/components/ui/parts';
import { Select } from '@/components/ui/Field';

export function Analytics() {
  return <div className="space-y-6">
      <PageHeader
        title="Hospital Analytics"
        description="Performance metrics and patient trends"
        actions={
          <>
            <div className="flex gap-2">
          <div className="w-44"><Select aria-label="Filter">
            <option>Last 6 Months</option>
            <option>Last Year</option>
            <option>All Time</option>
          </Select></div>
          <button className="bg-surface border border-line hover:bg-surface-2 text-fg px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
          </>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-mint rounded-lg text-forest-3">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-forest-3 bg-mint px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">
            Total Admissions
          </h3>
          <p className="text-2xl font-bold text-fg">1,284</p>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-sky-soft rounded-lg text-sky">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-forest-3 bg-mint px-2 py-1 rounded-full">
              +5%
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">
            Avg. Recovery Rate
          </h3>
          <p className="text-2xl font-bold text-fg">94.2%</p>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-soft rounded-lg text-amber">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-rose bg-rose-soft px-2 py-1 rounded-full">
              -2%
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">Avg. Wait Time</h3>
          <p className="text-2xl font-bold text-fg">18m</p>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-mint rounded-lg text-forest-3">
              <BarChart2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-forest-3 bg-mint px-2 py-1 rounded-full">
              +8%
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">Bed Occupancy</h3>
          <p className="text-2xl font-bold text-fg">82%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Admissions Chart */}
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="text-lg font-semibold text-fg mb-6">
            Admissions vs Discharges
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={admissionData}>
                <defs>
                  <linearGradient id="colorAdm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="rgb(var(--c-forest-3))" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="rgb(var(--c-forest-3))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorDis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="rgb(var(--c-sky))" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="rgb(var(--c-sky))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgb(var(--c-line))" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                fill: '#94a3b8'
              }} />
                <YAxis axisLine={false} tickLine={false} tick={{
                fill: '#94a3b8'
              }} />
                <Tooltip contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }} />
                <Legend />
                <Area type="monotone" dataKey="admissions" stroke="rgb(var(--c-forest-3))" fillOpacity={1} fill="url(#colorAdm)" name="Admissions" />
                <Area type="monotone" dataKey="discharges" stroke="rgb(var(--c-sky))" fillOpacity={1} fill="url(#colorDis)" name="Discharges" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Stratification */}
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="text-lg font-semibold text-fg mb-6">
            Patient Risk Stratification
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgb(var(--c-line))" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{
                fill: '#94a3b8'
              }} />
                <YAxis dataKey="level" type="category" axisLine={false} tickLine={false} tick={{
                fill: '#64748b',
                fontWeight: 500
              }} width={80} />
                <Tooltip cursor={{
                fill: '#f8fafc'
              }} contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={32}>
                  {riskData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.level === 'Critical' ? '#ef4444' : entry.level === 'High' ? '#f59e0b' : entry.level === 'Medium' ? '#3b82f6' : '#10b981'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>;
}