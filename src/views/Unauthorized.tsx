'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Home, LogOut, ShieldAlert } from 'lucide-react'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'

export function Unauthorized() {
  const { user, logout } = useAuth()
  const router = useRouter()

  return (
    <AuthLayout
      title="Access denied"
      subtitle={user ? `${user.name}, you do not have access to this page.` : 'You need to sign in to see this page.'}
    >
      <div className="mt-8 space-y-3">
        <p className="flex items-start gap-2.5 rounded-xl border border-rose/25 bg-rose-soft p-3.5 text-[13px] text-rose">
          <ShieldAlert size={16} className="mt-0.5 shrink-0" />
          Your account’s role does not include it. Ask an administrator if you need it.
        </p>
        <Link href={user ? '/' : '/login'} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest text-[14px] font-semibold text-white hover:opacity-90">
          <Home size={16} /> {user ? 'Go to your dashboard' : 'Sign in'}
        </Link>
        {user && (
          <Button
            variant="secondary"
            size="lg"
            className="w-full !rounded-xl"
            onClick={() => {
              logout()
              router.push('/login')
            }}
          >
            <LogOut size={16} /> Sign in as someone else
          </Button>
        )}
      </div>
    </AuthLayout>
  )
}
