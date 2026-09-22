'use client'

import { AppLayout } from '@/components/AppLayout'
import { AuditLogs } from '@/pages/AuditLogs'

export default function AuditLogsPage() {
  return (
    <AppLayout title="Audit Logs">
      <AuditLogs />
    </AppLayout>
  )
}
