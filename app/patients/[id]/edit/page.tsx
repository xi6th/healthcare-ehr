'use client'

import { AppLayout } from '@/components/AppLayout'
import { PatientEdit as PatientEditContent } from '@/views/PatientEdit'

export default function PatientEditPage() {
  return (
    <AppLayout title="Edit Patient">
      <PatientEditContent />
    </AppLayout>
  )
}
