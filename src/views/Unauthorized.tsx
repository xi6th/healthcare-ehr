'use client'

import Link from 'next/link'
import { ShieldX, Home, LogOut } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'

export function Unauthorized() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-surface-2 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-surface rounded-2xl shadow-lg border border-line p-8 text-center">
          <div className="w-16 h-16 bg-rose-soft rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldX className="w-8 h-8 text-rose" />
          </div>

          <h1 className="text-2xl font-bold text-fg mb-2">Access Denied</h1>
          <p className="text-fg-muted mb-6">
            {user
              ? `Sorry, ${user.name}. You don't have permission to access this page.`
              : 'You need to sign in to access this page.'
            }
          </p>

          <div className="space-y-3">
            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-forest hover:bg-forest-2 text-white font-medium rounded-lg transition-colors"
            >
              <Home className="w-4 h-4" />
              Go to Dashboard
            </Link>

            {user && (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-line hover:bg-surface-2 text-fg font-medium rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-line">
            <p className="text-xs text-fg-subtle">
              If you believe this is an error, please contact your system administrator.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
