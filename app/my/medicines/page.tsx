'use client'

import { AppLayout } from '@/components/AppLayout'
import { MyMedicines } from '@/views/MyCare'

export default function Page() {
  return (
    <AppLayout title="My medicines">
      <MyMedicines />
    </AppLayout>
  )
}
