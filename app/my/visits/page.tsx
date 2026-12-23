'use client'

import { AppLayout } from '@/components/AppLayout'
import { MyVisits } from '@/views/MyCare'

export default function Page() {
  return (
    <AppLayout title="My visits">
      <MyVisits />
    </AppLayout>
  )
}
