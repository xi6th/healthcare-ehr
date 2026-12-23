'use client'

import { BloodDonorEdit } from '@/views/BloodDonorEdit'
import { AppLayout } from '@/components/AppLayout'

export default function BloodDonorEditPage() {
  return (
    <AppLayout title="Edit Donor">
      <BloodDonorEdit />
    </AppLayout>
  )
}
