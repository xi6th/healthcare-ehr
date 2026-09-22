'use client'

import { AppLayout } from '@/components/AppLayout'
import { TreatmentPlanEdit } from '@/views/TreatmentPlanEdit'

export default function TreatmentPlanNewPage() {
  return <AppLayout title="New Treatment Plan"><TreatmentPlanEdit /></AppLayout>
}
