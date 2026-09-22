'use client'

import { AppLayout } from '@/components/AppLayout'
import { OrderEdit } from '@/pages/OrderEdit'

export default function OrderEditPage() {
  return (
    <AppLayout title="Edit Order">
      <OrderEdit />
    </AppLayout>
  )
}
