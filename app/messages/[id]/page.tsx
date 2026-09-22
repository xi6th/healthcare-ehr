'use client'

import { AppLayout } from '@/components/AppLayout'
import { MessageEdit } from '@/views/MessageEdit'

export default function MessageDetailPage() {
  return (
    <AppLayout title="Message">
      <MessageEdit />
    </AppLayout>
  )
}
