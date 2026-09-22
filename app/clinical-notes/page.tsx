'use client'

import { AppLayout } from '@/components/AppLayout'
import { ClinicalNotes } from '@/views/ClinicalNotes'

export default function ClinicalNotesPage() {
  return (
    <AppLayout title="Clinical Notes">
      <ClinicalNotes />
    </AppLayout>
  )
}
