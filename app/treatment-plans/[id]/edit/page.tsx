'use client'

import { AppLayout } from '@/components/AppLayout'
import { TreatmentPlanEdit } from '@/pages/TreatmentPlanEdit'

export default function TreatmentPlanEditPage() {
  return (
    <AppLayout title="Edit Treatment Plan">
      <TreatmentPlanEdit />
    </AppLayout>
  )
}
