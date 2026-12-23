'use client'

import { CheckCircle, Shield, UserPlus, Users } from 'lucide-react'
import { useAuth, type User, type UserRole } from '@/contexts/AuthContext'
import { Badge, Card } from '@/components/ui/parts'
import { ListScreen } from '@/components/ui/ListScreen'

const ROLE_TONE: Record<UserRole, 'rose' | 'green' | 'sky' | 'amber' | 'neutral'> = {
  admin: 'rose',
  doctor: 'green',
  nurse: 'green',
  receptionist: 'sky',
  patient: 'neutral',
}

export function UserManagement() {
  const { user: currentUser, users, deleteUser } = useAuth()

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users },
    { label: 'Admins', value: users.filter(u => u.role === 'admin').length, icon: Shield },
    { label: 'Doctors', value: users.filter(u => u.role === 'doctor').length, icon: Users },
    { label: 'Nurses', value: users.filter(u => u.role === 'nurse').length, icon: Users },
    { label: 'Active', value: users.length, icon: CheckCircle }, // All are active in this mock
  ]

  return (
    <ListScreen<User>
      title="User Management"
      description="Manage system users and permissions"
      summary={
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map(({ label, value, icon: Icon }) => (
            <Card key={label} className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint text-forest-3">
                <Icon size={19} />
              </span>
              <div>
                <p className="text-2xl font-bold tabular-nums">{value}</p>
                <p className="text-xs text-fg-muted">{label}</p>
              </div>
            </Card>
          ))}
        </div>
      }
      items={users}
      noun="user"
      tabs={{
        allLabel: 'All users',
        of: u => u.role,
        options: [
          { id: 'admin', label: 'Admins' },
          { id: 'doctor', label: 'Doctors' },
          { id: 'nurse', label: 'Nurses' },
          { id: 'receptionist', label: 'Receptionists' },
          { id: 'patient', label: 'Patients' },
        ],
      }}
      fields={[{ id: 'department', label: 'Department', get: u => u.department || '-' }]}
      searchText={u => `${u.name}\n${u.email}`}
      searchPlaceholder="Search by name or email..."
      create={{ label: 'Add User', icon: <UserPlus size={16} />, path: '/admin/users/new' }}
      editPath={id => `/admin/users/${id}/edit`}
      onDelete={deleteUser}
      // You can't delete the account you're signed in with.
      canDelete={u => u.id !== currentUser?.id}
      columns={[
        {
          id: 'name',
          header: 'User',
          width: '30%',
          sortValue: u => u.name.toLowerCase(),
          cell: u => (
            <div className="flex items-center gap-3">
              <img src={u.avatar} alt={u.name} className="h-9 w-9 shrink-0 rounded-full" />
              <div className="min-w-0">
                <div className="truncate font-semibold">{u.name}</div>
                <div className="truncate text-[12px] text-fg-subtle">{u.email}</div>
              </div>
            </div>
          ),
        },
        { id: 'role', header: 'Role', sortValue: u => u.role, cell: u => <Badge tone={ROLE_TONE[u.role]}><span className="capitalize">{u.role}</span></Badge> },
        { id: 'department', header: 'Department', sortValue: u => u.department ?? '', cell: u => <span className="text-fg-muted">{u.department || '-'}</span>, hideBelow: 'md' },
        { id: 'status', header: 'Status', cell: () => <Badge tone="green" dot>Active</Badge> },
        { id: 'lastActive', header: 'Last active', cell: () => <span className="whitespace-nowrap text-fg-muted">Just now</span>, hideBelow: 'lg' },
      ]}
    />
  )
}
