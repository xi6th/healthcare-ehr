'use client'

import { AppLayout } from '@/components/AppLayout'
import { AppointmentEdit } from '@/views/AppointmentEdit'

export default function AppointmentNewPage() {
  return <AppLayout title="New Appointment"><AppointmentEdit /></AppLayout>
}
