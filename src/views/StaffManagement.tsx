import { Plus } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { Badge } from '@/components/ui/parts';
import { ListScreen } from '@/components/ui/ListScreen';

const TONE = { Active: 'green', 'On Leave': 'amber', Inactive: 'neutral' } as const;

export function StaffManagement() {
  const { staffMembers, addStaff, deleteStaff } = useMonitoring();
  type Row = (typeof staffMembers)[number];

  return (
    <ListScreen<Row>
      title="Staff Management"
      description="Manage hospital staff, roles, and departments"
      items={staffMembers}
      noun="staff member"
      tabs={{
        allLabel: 'All staff',
        of: s => s.status,
        options: ['Active', 'On Leave', 'Inactive'].map(s => ({ id: s, label: s })),
      }}
      fields={[
        { id: 'role', label: 'Role', get: s => s.role },
        { id: 'department', label: 'Department', get: s => s.department },
      ]}
      searchText={s => `${s.name}\n${s.role}`}
      searchPlaceholder="Search staff..."
      create={{ label: 'Add Staff', icon: <Plus size={16} />, path: '/staff/new' }}
      editPath={id => `/staff/${id}/edit`}
      csv={{
        filename: 'staff.csv',
        header: ['Name', 'Role', 'Department', 'Email', 'Phone', 'Status'],
        row: s => [s.name, s.role, s.department, s.email, s.phone, s.status],
      }}
      onDelete={deleteStaff}
      onRestore={addStaff}
      columns={[
        {
          id: 'name',
          header: 'Name',
          sortValue: s => s.name.toLowerCase(),
          cell: s => (
            <div className="flex items-center gap-3">
              <img src={s.avatar} alt={s.name} className="h-9 w-9 shrink-0 rounded-full object-cover" />
              <div className="min-w-0">
                <div className="truncate font-semibold">{s.name}</div>
                <div className="truncate text-[12px] text-fg-subtle">{s.specialty}</div>
              </div>
            </div>
          ),
        },
        { id: 'role', header: 'Role', sortValue: s => s.role, cell: s => <span className="text-fg-muted">{s.role}</span> },
        { id: 'department', header: 'Department', sortValue: s => s.department, cell: s => <span className="text-fg-muted">{s.department}</span>, hideBelow: 'md' },
        {
          id: 'contact',
          header: 'Contact',
          width: '24%',
          hideBelow: 'lg',
          cell: s => (
            <div className="min-w-0 text-[12px] text-fg-muted">
              <div className="truncate">{s.email}</div>
              <div className="truncate">{s.phone}</div>
            </div>
          ),
        },
        { id: 'status', header: 'Status', sortValue: s => s.status, cell: s => <Badge tone={TONE[s.status]} dot>{s.status}</Badge> },
      ]}
    />
  );
}
