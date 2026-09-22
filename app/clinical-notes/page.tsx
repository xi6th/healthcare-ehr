'use client'

import { AppLayout } from '@/components/AppLayout'
import { ClinicalNotes } from '@/pages/ClinicalNotes'

export default function ClinicalNotesPage() {
  return (
    <AppLayout title="Clinical Notes">
      <ClinicalNotes />
    </AppLayout>
  )
}
