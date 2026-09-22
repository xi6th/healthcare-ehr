import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Plus, Edit, Download, Users, Trash2, CheckSquare, Square } from 'lucide-react';
import { roles } from '@/data/mock';
import { useMonitoring } from '@/contexts/MonitoringContext';

export function RoleManagement() {
  const router = useRouter();
  const { deleteRole } = useMonitoring();
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);

  const handleSelectRole = (roleId: string) => {
    setSelectedRoles(prev =>
      prev.includes(roleId)
        ? prev.filter(id => id !== roleId)
        : [...prev, roleId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRoles.length === roles.length) {
      setSelectedRoles([]);
    } else {
      setSelectedRoles(roles.map(r => r.id));
    }
  };

  const handleBulkEdit = () => {
    if (selectedRoles.length === 1) {
      router.push(`/roles/${selectedRoles[0]}/edit`);
    } else {
      alert('Please select exactly one role to edit');
    }
  };

  const handleBulkDelete = () => {
    if (selectedRoles.length === 0) return;

    if (confirm(`Are you sure you want to delete ${selectedRoles.length} role(s)?`)) {
      selectedRoles.forEach(id => deleteRole(id));
      setSelectedRoles([]);
    }
  };

  const handleExport = () => {
    const dataToExport = selectedRoles.length > 0
      ? roles.filter(r => selectedRoles.includes(r.id))
      : roles;

    const csv = [
      ['Role Name', 'Description', 'Users Count'].join(','),
      ...dataToExport.map(r => [r.name, r.description, r.usersCount.toString()].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roles.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Role & Permissions
          </h1>
          <p className="text-slate-500 text-sm">
            Manage system access and security roles (RBAC)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExport} className="bg-white border border-slate-200 text-slate-700 p-2 rounded-lg hover:bg-slate-50 transition-colors" title="Export">
            <Download className="w-4 h-4" />
          </button>
          <button onClick={() => router.push('/roles/new')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> Create Role
          </button>

          {/* Bulk Action Buttons - Show when items selected */}
          {selectedRoles.length > 0 && (
            <>
              <div className="h-8 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600 whitespace-nowrap">
                  {selectedRoles.length} selected
                </span>
                <button onClick={handleBulkEdit} className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium" title="Edit selected">
                  <Edit className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
                <button onClick={handleBulkDelete} className="bg-white border border-red-200 text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 text-sm font-medium" title="Delete selected">
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map(role => <div key={role.id} className={`bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group relative ${selectedRoles.includes(role.id) ? 'ring-2 ring-blue-500' : ''}`}>
            <div className="absolute top-4 left-4 z-10" onClick={e => e.stopPropagation()}>
              <button onClick={() => handleSelectRole(role.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                {selectedRoles.includes(role.id) ? (
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                ) : (
                  <Square className="w-5 h-5" />
                )}
              </button>
            </div>
            <div onClick={() => router.push(`/roles/${role.id}/edit`)}>
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <Shield className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                {role.name}
              </h3>
              <p className="text-sm text-slate-500 mb-4 h-10">
                {role.description}
              </p>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                <Users className="w-4 h-4" />
                {role.usersCount} Users Assigned
              </div>
            </div>
          </div>)}
      </div>
    </div>;
}
