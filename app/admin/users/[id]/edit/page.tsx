'use client'

import { AppLayout } from '@/components/AppLayout'
import { UserEdit } from '@/portals/admin/UserEdit'

export default function EditUserPage() {
  return (
    <AppLayout title="Edit User">
      <UserEdit />
    </AppLayout>
  )
}
