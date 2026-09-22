'use client'

import { AppLayout } from '@/components/AppLayout'
import { EPrescribing } from '@/views/EPrescribing'

export default function EPrescribingPage() {
  return (
    <AppLayout title="E-Prescribing">
      <EPrescribing />
    </AppLayout>
  )
}
