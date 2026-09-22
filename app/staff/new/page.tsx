'use client'

import { AppLayout } from '@/components/AppLayout'
import { StaffEdit } from '@/views/StaffEdit'

export default function StaffNewPage() {
  return <AppLayout title="New Staff Member"><StaffEdit /></AppLayout>
}
