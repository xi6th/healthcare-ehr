'use client'

import { AppLayout } from '@/components/AppLayout'
import { TreatmentPlanEdit } from '@/pages/TreatmentPlanEdit'

export default function TreatmentPlanNewPage() {
  return <AppLayout title="New Treatment Plan"><TreatmentPlanEdit /></AppLayout>
}
