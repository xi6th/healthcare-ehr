'use client'

import { AppLayout } from '@/components/AppLayout'
import { OrderEdit } from '@/pages/OrderEdit'

export default function OrderNewPage() {
  return <AppLayout title="New Order"><OrderEdit /></AppLayout>
}
