import { AppLayout } from '@/components/AppLayout'
import { UserManagement } from '@/portals/admin/UserManagement'

export default function AdminUsersPage() {
  return (
    <AppLayout title="User Management">
      <UserManagement />
    </AppLayout>
  )
}
