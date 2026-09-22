'use client'

import { AppLayout } from '@/components/AppLayout'
import { PatientEdit as PatientEditContent } from '@/pages/PatientEdit'

export default function PatientNewPage() {
  return (
    <AppLayout title="New Patient">
      <PatientEditContent />
    </AppLayout>
  )
}
