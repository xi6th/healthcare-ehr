import { AppLayout } from '@/components/AppLayout'
import { UserEdit } from '@/portals/admin/UserEdit'

export default function NewUserPage() {
  return (
    <AppLayout title="Add New User">
      <UserEdit />
    </AppLayout>
  )
}
