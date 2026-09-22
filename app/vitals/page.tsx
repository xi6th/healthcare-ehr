'use client'

import { AppLayout } from '@/components/AppLayout'
import { LiveVitals } from '@/pages/LiveVitals'

export default function VitalsPage() {
  return (
    <AppLayout title="Live Vitals">
      <LiveVitals />
    </AppLayout>
  )
}
