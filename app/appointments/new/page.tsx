'use client'

import { AppLayout } from '@/components/AppLayout'
import { AppointmentEdit } from '@/pages/AppointmentEdit'

export default function AppointmentNewPage() {
  return <AppLayout title="New Appointment"><AppointmentEdit /></AppLayout>
}
