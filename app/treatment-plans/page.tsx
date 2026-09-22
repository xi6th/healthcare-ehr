'use client'

import { AppLayout } from '@/components/AppLayout'
import { TreatmentPlans } from '@/pages/TreatmentPlans'

export default function TreatmentPlansPage() {
  return (
    <AppLayout title="Treatment Plans">
      <TreatmentPlans />
    </AppLayout>
  )
}
