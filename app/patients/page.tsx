'use client'

import { AppLayout } from '@/components/AppLayout'
import { Patients as PatientsContent } from '@/views/Patients'

export default function PatientsPage() {
  return (
    <AppLayout title="Patient Records">
      <PatientsContent />
    </AppLayout>
  )
}
