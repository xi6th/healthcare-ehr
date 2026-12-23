import React from 'react';
import { DollarSign, CreditCard, FileText, Download, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';import { PageHeader } from '@/components/ui/parts';

export function Billing() {
  const data = [{
    month: 'Jan',
    revenue: 45000
  }, {
    month: 'Feb',
    revenue: 52000
  }, {
    month: 'Mar',
    revenue: 48000
  }, {
    month: 'Apr',
    revenue: 61000
  }, {
    month: 'May',
    revenue: 55000
  }, {
    month: 'Jun',
    revenue: 67000
  }];
  return <div className="space-y-6">
      <PageHeader
        title="Billing & Insurance"
        description="Financial overview and claims management"
        actions={
          <>
            <button className="bg-surface border border-line text-fg px-4 py-2 rounded-lg text-sm font-medium hover:bg-surface-2 flex items-center gap-2">
          <Download className="w-4 h-4" /> Export Report
        </button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-mint rounded-lg text-forest-3">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-forest-3 bg-mint px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">
            Total Revenue (YTD)
          </h3>
          <p className="text-2xl font-bold text-fg">$328,450</p>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-mint rounded-lg text-forest-3">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-fg-muted bg-surface-2 px-2 py-1 rounded-full">
              Pending
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">
            Outstanding Claims
          </h3>
          <p className="text-2xl font-bold text-fg">24</p>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-sky-soft rounded-lg text-sky">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-forest-3 bg-mint px-2 py-1 rounded-full">
              98%
            </span>
          </div>
          <h3 className="text-fg-muted text-sm font-medium">
            Collection Rate
          </h3>
          <p className="text-2xl font-bold text-fg">$42,100</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="text-lg font-bold text-fg mb-6">
            Revenue Trend
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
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
                <Area type="monotone" dataKey="revenue" stroke="rgb(var(--c-sky))" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl border border-line shadow-sm">
          <h3 className="text-lg font-bold text-fg mb-4">
            Recent Transactions
          </h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="flex justify-between items-center p-3 hover:bg-surface-2 rounded-lg transition-colors">
                <div>
                  <p className="text-sm font-medium text-fg">
                    Payment Received
                  </p>
                  <p className="text-xs text-fg-muted">
                    Sarah Jenkins • Insurance
                  </p>
                </div>
                <span className="text-sm font-bold text-forest-3">
                  +$150.00
                </span>
              </div>)}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-forest-3 font-medium hover:bg-mint rounded-lg transition-colors">
            View All Transactions
          </button>
        </div>
      </div>
    </div>;
}