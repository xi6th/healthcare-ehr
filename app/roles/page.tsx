'use client'

import { AppLayout } from '@/components/AppLayout'
import { RoleManagement } from '@/views/RoleManagement'

export default function RolesPage() {
  return (
    <AppLayout title="Role Management">
      <RoleManagement />
    </AppLayout>
  )
}
