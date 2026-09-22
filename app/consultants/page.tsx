'use client'

import { AppLayout } from '@/components/AppLayout'
import { Consultants } from '@/pages/Consultants'

export default function ConsultantsPage() {
  return (
    <AppLayout title="Consultants">
      <Consultants />
    </AppLayout>
  )
}
