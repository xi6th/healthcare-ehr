'use client'

import { AppLayout } from '@/components/AppLayout'
import { Appointments } from '@/views/Appointments'

export default function AppointmentsPage() {
  return (
    <AppLayout title="Appointments">
      <Appointments />
    </AppLayout>
  )
}
