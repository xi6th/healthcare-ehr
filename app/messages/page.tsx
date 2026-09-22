'use client'

import { AppLayout } from '@/components/AppLayout'
import { Messages } from '@/views/Messages'

export default function MessagesPage() {
  return (
    <AppLayout title="Messages">
      <Messages />
    </AppLayout>
  )
}
