'use client'

import { AppLayout } from '@/components/AppLayout'
import { MyResults } from '@/views/MyCare'

export default function Page() {
  return (
    <AppLayout title="My results">
      <MyResults />
    </AppLayout>
  )
}
