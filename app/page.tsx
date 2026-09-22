'use client'

import { useRouter } from 'next/navigation'
import { Dashboard as DashboardContent } from '@/views/Dashboard'
import { AppLayout } from '@/components/AppLayout'

export default function HomePage() {
  return (
    <AppLayout>
      <DashboardContent />
    </AppLayout>
  )
}
