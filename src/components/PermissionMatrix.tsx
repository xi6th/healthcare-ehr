import React from 'react';
import type { Permission } from '@/data/mock';

interface PermissionMatrixProps {
  permissions: Permission[];
  onChange: (permissions: Permission[]) => void;
}

const MODULES = ['Patients', 'Appointments', 'Labs', 'Orders', 'Treatment Plans', 'Staff', 'Messages'];
const ACTIONS = ['view', 'create', 'edit', 'delete', 'approve'] as const;
const NONE = { view: false, create: false, edit: false, delete: false, approve: false };

export function PermissionMatrix({ permissions, onChange }: PermissionMatrixProps) {
  // Every standard module, plus any others the role already has.
  const modules = Array.from(new Set([...MODULES, ...permissions.map(p => p.module)]));
  const actionsFor = (module: string) => permissions.find(p => p.module === module)?.actions ?? NONE;

  const set = (module: string, action: typeof ACTIONS[number], on: boolean) => {
    const next = { module, actions: { ...actionsFor(module), [action]: on } };
    onChange(permissions.some(p => p.module === module)
      ? permissions.map(p => p.module === module ? next : p)
      : [...permissions, next]);
  };

  return <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-left text-[13.5px]">
        <thead className="border-b border-line bg-surface-2 font-semibold">
          <tr>
            <th className="px-4 py-3">Module</th>
            {ACTIONS.map(action => <th key={action} className="px-4 py-3 text-center capitalize">{action}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {modules.map(module => <tr key={module} className="hover:bg-surface-2/50">
              <td className="px-4 py-3 font-medium">{module}</td>
              {ACTIONS.map(action => <td key={action} className="px-4 py-3 text-center">
                  <input
                    type="checkbox"
                    aria-label={`${action} ${module}`}
                    className="h-4 w-4 cursor-pointer rounded"
                    checked={actionsFor(module)[action]}
                    onChange={e => set(module, action, e.target.checked)}
                  />
                </td>)}
            </tr>)}
        </tbody>
      </table>
    </div>;
}
