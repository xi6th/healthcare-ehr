'use client'

import { AppLayout } from '@/components/AppLayout'
import { LabResults } from '@/views/LabResults'

export default function LabsPage() {
  return (
    <AppLayout title="Lab Results">
      <LabResults />
    </AppLayout>
  )
}
