'use client'

import { AppLayout } from '@/components/AppLayout'
import { AppointmentEdit } from '@/pages/AppointmentEdit'

export default function AppointmentEditPage() {
  return (
    <AppLayout title="Edit Appointment">
      <AppointmentEdit />
    </AppLayout>
  )
}
