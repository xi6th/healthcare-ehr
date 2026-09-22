'use client'

import { AppLayout } from '@/components/AppLayout'
import { LabResultEdit } from '@/pages/LabResultEdit'

export default function LabResultEditPage() {
  return (
    <AppLayout title="Edit Lab Result">
      <LabResultEdit />
    </AppLayout>
  )
}
