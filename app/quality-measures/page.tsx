'use client'

import { AppLayout } from '@/components/AppLayout'
import { QualityMeasures } from '@/views/QualityMeasures'

export default function QualityMeasuresPage() {
  return (
    <AppLayout title="Quality Measures">
      <QualityMeasures />
    </AppLayout>
  )
}
