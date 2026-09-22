import type { Metadata } from 'next'
import './globals.css'
import { MonitoringProvider } from '@/contexts/MonitoringContext'
import { SidebarProvider } from '@/contexts/SidebarContext'
import { AuthProvider } from '@/contexts/AuthContext'

export const metadata: Metadata = {
  title: 'EHR System',
  description: 'Electronic Health Records System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <SidebarProvider>
            <MonitoringProvider>
              {children}
            </MonitoringProvider>
          </SidebarProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
