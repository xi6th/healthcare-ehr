import React from 'react';
import { DollarSign, CreditCard, FileText, Download, TrendingUp } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Billing & Insurance
          </h1>
          <p className="text-slate-500 text-sm">
            Financial overview and claims management
          </p>
        </div>
        <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-green-50 rounded-lg text-green-600">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">
            Total Revenue (YTD)
          </h3>
          <p className="text-2xl font-bold text-slate-900">$328,450</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-full">
              Pending
            </span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">
            Outstanding Claims
          </h3>
          <p className="text-2xl font-bold text-slate-900">24</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              98%
            </span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">
            Collection Rate
          </h3>
          <p className="text-2xl font-bold text-slate-900">$42,100</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Revenue Trend
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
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
                <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Recent Transactions
          </h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg transition-colors">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Payment Received
                  </p>
                  <p className="text-xs text-slate-500">
                    Sarah Jenkins • Insurance
                  </p>
                </div>
                <span className="text-sm font-bold text-green-600">
                  +$150.00
                </span>
              </div>)}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
            View All Transactions
          </button>
        </div>
      </div>
    </div>;
}