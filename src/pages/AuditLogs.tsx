import React from 'react';
import { Shield, Search, Filter, Download } from 'lucide-react';
import { auditLogs } from '@/data/mock';
export function AuditLogs() {
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Audit Logs</h1>
          <p className="text-slate-500 text-sm">
            Compliance tracking and system activity
          </p>
        </div>
        <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
          <Download className="w-4 h-4" />
          Export Logs (CSV)
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search logs..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <select className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Actions</option>
            <option>Viewed Record</option>
            <option>Updated Vitals</option>
            <option>Approved Plan</option>
          </select>
          <input type="date" className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Timestamp
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">User</th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Action
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Target
                </th>
                <th className="px-6 py-4 font-semibold text-slate-700">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map(log => <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                        {log.userName.charAt(0)}
                      </div>
                      <span className="font-medium text-slate-900">
                        {log.userName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${log.action.includes('Viewed') ? 'bg-blue-50 text-blue-700' : log.action.includes('Updated') ? 'bg-amber-50 text-amber-700' : log.action.includes('Approved') ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{log.target}</td>
                  <td className="px-6 py-4 text-slate-500">{log.details}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}