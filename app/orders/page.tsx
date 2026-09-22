'use client'

import { AppLayout } from '@/components/AppLayout'
import { Orders } from '@/views/Orders'

export default function OrdersPage() {
  return (
    <AppLayout title="Orders">
      <Orders />
    </AppLayout>
  )
}
