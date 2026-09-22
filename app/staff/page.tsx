'use client'

import { AppLayout } from '@/components/AppLayout'
import { StaffManagement } from '@/pages/StaffManagement'

export default function StaffPage() {
  return (
    <AppLayout title="Staff Management">
      <StaffManagement />
    </AppLayout>
  )
}
