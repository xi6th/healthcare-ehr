'use client'

import { AppLayout } from '@/components/AppLayout'
import { LabResults } from '@/pages/LabResults'

export default function LabsPage() {
  return (
    <AppLayout title="Lab Results">
      <LabResults />
    </AppLayout>
  )
}
