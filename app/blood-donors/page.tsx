'use client'

import { BloodDonors } from '@/views/BloodDonors'
import { AppLayout } from '@/components/AppLayout'

export default function BloodDonorsPage() {
  return (
    <AppLayout title="Blood Donors">
      <BloodDonors />
    </AppLayout>
  )
}
