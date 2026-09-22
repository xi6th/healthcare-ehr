import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shield, Lock, Users, Activity, Save, X, ChevronLeft } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Role, Permission } from '@/data/mock';
import { PermissionMatrix } from '@/components/PermissionMatrix';

const DEFAULT_ROLE: Role = {
  id: '',
  name: '',
  description: '',
  level: 1,
  usersCount: 0,
  permissions: []
};

const DEFAULT_PERMISSIONS: Permission[] = [
  { module: 'Patients', actions: { view: false, create: false, edit: false, delete: false, approve: false } },
  { module: 'Appointments', actions: { view: false, create: false, edit: false, delete: false, approve: false } },
  { module: 'Labs', actions: { view: false, create: false, edit: false, delete: false, approve: false } },
  { module: 'Orders', actions: { view: false, create: false, edit: false, delete: false, approve: false } },
  { module: 'Treatment Plans', actions: { view: false, create: false, edit: false, delete: false, approve: false } },
  { module: 'Staff', actions: { view: false, create: false, edit: false, delete: false, approve: false } },
  { module: 'Messages', actions: { view: false, create: false, edit: false, delete: false, approve: false } }
];

export function RoleEdit() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { roles, addRole, updateRole } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingRole = roles.find(r => r.id === id);

  const [formData, setFormData] = useState<Role>(
    isCreateMode ? DEFAULT_ROLE : (existingRole || roles[0])
  );

  const [activeTab, setActiveTab] = useState('permissions');

  const tabs = [
    { id: 'details', label: 'Role Details', icon: Shield },
    { id: 'permissions', label: 'Permissions', icon: Lock },
    { id: 'users', label: 'Assigned Users', icon: Users },
    { id: 'audit', label: 'Audit Log', icon: Activity }
  ];

  const handleSave = () => {
    if (isCreateMode) {
      const newRole: Role = {
        ...formData,
        id: Date.now().toString(),
        permissions: formData.permissions.length > 0 ? formData.permissions : DEFAULT_PERMISSIONS
      };
      addRole(newRole);
    } else {
      updateRole(formData);
    }
    router.push('/roles');
  };

  const updateField = (field: keyof Role, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionsChange = (permissions: Permission[]) => {
    setFormData(prev => ({ ...prev, permissions }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/roles')}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-slate-500" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isCreateMode ? 'New Role' : `Edit Role: ${formData.name}`}
            </h1>
            <p className="text-slate-500 text-sm">
              Level {formData.level} Access Control
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => router.push('/roles')}
            className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" /> {isCreateMode ? 'Create Role' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 overflow-x-auto">
          <div className="flex">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'permissions' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-slate-900">
                  Access Control Matrix
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handlePermissionsChange(DEFAULT_PERMISSIONS.map(p => ({ ...p, actions: { view: true, create: true, edit: true, delete: true, approve: true } })))}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Grant All
                  </button>
                  <span className="text-slate-300">|</span>
                  <button
                    onClick={() => handlePermissionsChange(DEFAULT_PERMISSIONS.map(p => ({ ...p, actions: { view: false, create: false, edit: false, delete: false, approve: false } })))}
                    className="text-xs text-red-600 hover:underline"
                  >
                    Revoke All
                  </button>
                </div>
              </div>
              <PermissionMatrix
                permissions={formData.permissions}
                onChange={handlePermissionsChange}
              />
            </div>
          )}

          {activeTab === 'details' && (
            <div className="max-w-2xl space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Role Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Nurse"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Role description and responsibilities..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Access Level
                </label>
                <input
                  type="number"
                  value={formData.level}
                  onChange={(e) => updateField('level', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  max="10"
                />
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="text-center py-12 text-slate-500">
              User assignment list placeholder
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="text-center py-12 text-slate-500">
              Audit logs placeholder
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
