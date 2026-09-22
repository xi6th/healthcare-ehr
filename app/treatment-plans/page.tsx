'use client'

import { AppLayout } from '@/components/AppLayout'
import { TreatmentPlans } from '@/views/TreatmentPlans'

export default function TreatmentPlansPage() {
  return (
    <AppLayout title="Treatment Plans">
      <TreatmentPlans />
    </AppLayout>
  )
}
