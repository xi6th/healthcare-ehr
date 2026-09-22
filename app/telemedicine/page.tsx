'use client'

import { AppLayout } from '@/components/AppLayout'
import { Telemedicine } from '@/views/Telemedicine'

export default function TelemedicinePage() {
  return (
    <AppLayout title="Telemedicine">
      <Telemedicine />
    </AppLayout>
  )
}
