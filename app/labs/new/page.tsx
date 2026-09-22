'use client'

import { AppLayout } from '@/components/AppLayout'
import { LabResultEdit } from '@/pages/LabResultEdit'

export default function LabNewPage() {
  return <AppLayout title="New Lab Result"><LabResultEdit /></AppLayout>
}
