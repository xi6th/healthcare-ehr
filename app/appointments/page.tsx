'use client'

import { AppLayout } from '@/components/AppLayout'
import { Appointments } from '@/pages/Appointments'

export default function AppointmentsPage() {
  return (
    <AppLayout title="Appointments">
      <Appointments />
    </AppLayout>
  )
}
