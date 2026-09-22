'use client'

import { AppLayout } from '@/components/AppLayout'
import { Settings } from '@/pages/Settings'

export default function SettingsPage() {
  return (
    <AppLayout title="Settings">
      <Settings />
    </AppLayout>
  )
}
