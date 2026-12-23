import { Plus, Shield } from 'lucide-react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { ListScreen } from '@/components/ui/ListScreen';

export function RoleManagement() {
  const { roles, addRole, deleteRole } = useMonitoring();
  type Row = (typeof roles)[number];

  return (
    <ListScreen<Row>
      title="Role & Permissions"
      description="Manage system access and security roles (RBAC)"
      items={roles}
      noun="role"
      searchText={r => `${r.name} ${r.description}`}
      searchPlaceholder="Search roles..."
      create={{ label: 'Create Role', icon: <Plus size={16} />, path: '/roles/new' }}
      editPath={id => `/roles/${id}/edit`}
      csv={{
        filename: 'roles.csv',
        header: ['Role Name', 'Description', 'Users Count'],
        row: r => [r.name, r.description, r.usersCount.toString()],
      }}
      onDelete={deleteRole}
      onRestore={addRole}
      columns={[
        {
          id: 'name',
          header: 'Role',
          sortValue: r => r.name.toLowerCase(),
          cell: r => (
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint text-forest-3">
                <Shield size={17} />
              </span>
              <span className="truncate font-semibold">{r.name}</span>
            </div>
          ),
        },
        { id: 'description', header: 'Description', width: '50%', cell: r => <span className="text-fg-muted">{r.description}</span> },
        { id: 'users', header: 'Users assigned', align: 'right', sortValue: r => r.usersCount, cell: r => <span className="font-semibold tabular-nums">{r.usersCount}</span> },
      ]}
    />
  );
}
