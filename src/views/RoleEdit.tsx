import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Role, Permission, type RoleAssignment, type AccessReview } from '@/data/mock';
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
import { EditPage } from '@/components/ui/EditPage';
import { FormSection } from '@/components/ui/FormSection';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { EntryList } from '@/components/ui/EntryList';

export function RoleEdit() {
  const params = useParams();
  const id = params.id as string;
  const { roles, addRole, updateRole, staffMembers } = useMonitoring();

  // On /<entity>/new there is no [id] segment, so params.id is undefined.
  const isCreateMode = !id || id === 'new';
  const existingRole = roles.find(r => r.id === id);

  const [formData, setFormData] = useState<Role>(
    isCreateMode ? DEFAULT_ROLE : (existingRole || roles[0])
  );

  const [initial] = useState(formData);
  const dirty = JSON.stringify(formData) !== JSON.stringify(initial);
  const [activeTab, setActiveTab] = useState('permissions');

  const tabs = [
    { id: 'details', label: 'Role Details' },
    { id: 'permissions', label: 'Permissions' },
    { id: 'users', label: 'Assigned Users' },
    { id: 'audit', label: 'Access Reviews' },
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
  };

  const updateField = (field: keyof Role, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionsChange = (permissions: Permission[]) => {
    setFormData(prev => ({ ...prev, permissions }));
  };

  return (
    <EditPage
      backLabel="Roles"
      backHref="/roles"
      redirectTo="/roles"
      noun="role"
      title={isCreateMode ? 'New Role' : `Edit Role: ${formData.name}`}
      subtitle={`Level ${formData.level} Access Control`}
      isNew={isCreateMode}
      dirty={dirty}
      tabs={tabs}
      tab={activeTab}
      onTab={setActiveTab}
      onSave={handleSave}
      onDiscard={() => setFormData(initial)}
    >
      {activeTab === 'permissions' && (
        <FormSection title="Access Control Matrix" columns={1}>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => handlePermissionsChange(DEFAULT_PERMISSIONS.map(p => ({ ...p, actions: { view: true, create: true, edit: true, delete: true, approve: true } })))}>Grant All</Button>
            <Button variant="danger" size="sm" onClick={() => handlePermissionsChange(DEFAULT_PERMISSIONS.map(p => ({ ...p, actions: { view: false, create: false, edit: false, delete: false, approve: false } })))}>Revoke All</Button>
          </div>
          <PermissionMatrix permissions={formData.permissions} onChange={handlePermissionsChange} />
        </FormSection>
      )}

      {activeTab === 'details' && (
        <FormSection title="Role Details">
          <Field label="Role Name">
            <Input type="text" value={formData.name} onChange={(e) => updateField('name', e.target.value)} placeholder="e.g., Nurse" aria-label="Role Name" />
          </Field>
          <Field label="Access Level">
            <Input type="number" value={formData.level} onChange={(e) => updateField('level', parseInt(e.target.value) || 1)} min="1" max="10" aria-label="Access Level" />
          </Field>
          <Field label="Description" span="full">
            <Textarea value={formData.description} onChange={(e) => updateField('description', e.target.value)} rows={3} placeholder="Role description and responsibilities..." aria-label="Description" />
          </Field>
        </FormSection>
      )}

      {activeTab === 'users' && <FormSection title="Assigned Staff" description="Give the role only to people whose job needs it, and record why." columns={1}>
        <EntryList<RoleAssignment>
          noun="assignment"
          empty="No staff assigned to this role."
          items={formData.assignments || []}
          onAdd={(item) => updateField('assignments', [...(formData.assignments || []), item])}
          onUpdate={(item) => updateField('assignments', (formData.assignments || []).map(x => x.id === item.id ? item : x))}
          onRemove={(rid) => updateField('assignments', (formData.assignments || []).filter(x => x.id !== rid))}
          note="Recorded on the role. It does not change what anyone can do in this demo."
          fields={[
            { key: 'staffId', label: 'Staff member', type: 'select', required: true, options: staffMembers.map(s => ({ value: s.id, label: `${s.name} (${s.department})` })) },
            { key: 'effective', label: 'Effective from', type: 'date', required: true },
            { key: 'expires', label: 'Expires', type: 'date' },
            { key: 'reason', label: 'Business reason', required: true, full: true },
          ]}
          summary={(x) => ({
            title: staffMembers.find(s => s.id === x.staffId)?.name ?? 'Unknown staff member',
            meta: [`from ${x.effective}`, x.expires && `expires ${x.expires}`, x.reason],
          })}
        />
      </FormSection>}

      {activeTab === 'audit' && <FormSection title="Access Reviews" description="Periodic check that this role and its members are still right. This is not an automatic audit trail; the app does not keep one yet." columns={1}>
        <EntryList<AccessReview>
          noun="access review"
          empty="This role has not been reviewed."
          items={formData.accessReviews || []}
          onAdd={(item) => updateField('accessReviews', [...(formData.accessReviews || []), item])}
          note="Use Save changes to keep this on the role."
          fields={[
            { key: 'date', label: 'Review date', type: 'date', required: true },
            { key: 'reviewer', label: 'Reviewer', required: true },
            { key: 'decision', label: 'Decision', type: 'select', required: true, options: ['Certified', 'Changes required', 'Revoke'] },
            { key: 'nextReview', label: 'Next review due', type: 'date' },
            { key: 'notes', label: 'Notes', type: 'textarea', full: true },
          ]}
          summary={(x) => ({
            title: x.date,
            meta: [`Reviewed by ${x.reviewer}`, x.nextReview && `Next due ${x.nextReview}`],
            note: x.notes,
            badge: { label: x.decision, tone: x.decision === 'Certified' ? 'green' : x.decision === 'Revoke' ? 'rose' : 'amber' },
          })}
        />
      </FormSection>}
    </EditPage>
  );
}
