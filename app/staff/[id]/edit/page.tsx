'use client'

import { AppLayout } from '@/components/AppLayout'
import { StaffEdit } from '@/views/StaffEdit'

export default function StaffEditPage() {
  return (
    <AppLayout title="Edit Staff">
      <StaffEdit />
    </AppLayout>
  )
}
