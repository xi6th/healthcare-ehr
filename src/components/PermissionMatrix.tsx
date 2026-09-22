import React from 'react';
import { Check, X, Minus } from 'lucide-react';
interface PermissionMatrixProps {
  permissions: any[];
  onChange: (permissions: any[]) => void;
}
export function PermissionMatrix({
  permissions,
  onChange
}: PermissionMatrixProps) {
  const modules = ['Patients', 'Vitals', 'Labs', 'Orders', 'Settings', 'Staff'];
  const actions = ['View', 'Create', 'Edit', 'Delete', 'Approve'];
  return <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
          <tr>
            <th className="px-4 py-3">Module</th>
            {actions.map(action => <th key={action} className="px-4 py-3 text-center">
                {action}
              </th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {modules.map(module => <tr key={module} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-900">{module}</td>
              {actions.map(action => <td key={action} className="px-4 py-3 text-center">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked={Math.random() > 0.5} // Mock data
            />
                </td>)}
            </tr>)}
        </tbody>
      </table>
    </div>;
}