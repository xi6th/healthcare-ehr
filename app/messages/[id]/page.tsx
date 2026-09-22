'use client'

import { AppLayout } from '@/components/AppLayout'
import { MessageEdit } from '@/pages/MessageEdit'

export default function MessageDetailPage() {
  return (
    <AppLayout title="Message">
      <MessageEdit />
    </AppLayout>
  )
}
