'use client'

import { AppLayout } from '@/components/AppLayout'
import { PatientEdit as PatientEditContent } from '@/pages/PatientEdit'

export default function PatientEditPage() {
  return (
    <AppLayout title="Edit Patient">
      <PatientEditContent />
    </AppLayout>
  )
}
