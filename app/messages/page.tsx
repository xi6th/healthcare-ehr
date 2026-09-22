'use client'

import { AppLayout } from '@/components/AppLayout'
import { Messages } from '@/pages/Messages'

export default function MessagesPage() {
  return (
    <AppLayout title="Messages">
      <Messages />
    </AppLayout>
  )
}
