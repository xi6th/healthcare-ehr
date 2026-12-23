import React from 'react';
import { Shield, Search, Filter, Download } from 'lucide-react';
import { auditLogs } from '@/data/mock';import { PageHeader } from '@/components/ui/parts';
import { Input, Select } from '@/components/ui/Field';

export function AuditLogs() {
  return <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description="Compliance tracking and system activity"
        actions={
          <>
            <button className="bg-surface border border-line hover:bg-surface-2 text-fg px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
          <Download className="w-4 h-4" />
          Export Logs (CSV)
        </button>
          </>
        }
      />

      {/* Filters */}
      <div className="bg-surface p-4 rounded-xl border border-line shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle" />
          <Input type="text" placeholder="Search logs..." className="pl-10" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="w-44"><Select aria-label="Filter">
            <option>All Actions</option>
            <option>Viewed Record</option>
            <option>Updated Vitals</option>
            <option>Approved Plan</option>
          </Select></div>
          <div className="w-44"><Input type="date" /></div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-surface rounded-xl border border-line shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-2 border-b border-line">
              <tr>
                <th className="px-6 py-4 font-semibold text-fg">
                  Timestamp
                </th>
                <th className="px-6 py-4 font-semibold text-fg">User</th>
                <th className="px-6 py-4 font-semibold text-fg">
                  Action
                </th>
                <th className="px-6 py-4 font-semibold text-fg">
                  Target
                </th>
                <th className="px-6 py-4 font-semibold text-fg">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {auditLogs.map(log => <tr key={log.id} className="hover:bg-surface-2 transition-colors">
                  <td className="px-6 py-4 text-fg-muted font-mono text-xs">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-surface-3 flex items-center justify-center text-[10px] font-bold text-fg-muted">
                        {log.userName.charAt(0)}
                      </div>
                      <span className="font-medium text-fg">
                        {log.userName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${log.action.includes('Viewed') ? 'bg-mint text-forest-3' : log.action.includes('Updated') ? 'bg-amber-soft text-amber' : log.action.includes('Approved') ? 'bg-mint text-forest-3' : 'bg-surface-2 text-fg'}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-fg-muted">{log.target}</td>
                  <td className="px-6 py-4 text-fg-muted">{log.details}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}