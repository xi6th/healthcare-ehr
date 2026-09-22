'use client'

import { AppLayout } from '@/components/AppLayout'
import { Billing } from '@/views/Billing'

export default function BillingPage() {
  return (
    <AppLayout title="Billing">
      <Billing />
    </AppLayout>
  )
}
