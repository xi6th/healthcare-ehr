'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Mail } from 'lucide-react'
import Link from 'next/link'
import { AuthError, AuthField, PasswordField } from '@/components/AuthField'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/Button'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const success = await login(email, password)
      if (success) {
        // Redirect based on user role will be handled by useEffect in auth context
        router.push('/')
      } else {
        setError('Invalid email or password. Try: doctor@medipulse.ai / password123')
      }
    } catch (err) {
      setError('An error occurred during login. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const demoAccounts = [
    { email: 'admin@medipulse.ai', role: 'Admin' },
    { email: 'doctor@medipulse.ai', role: 'Doctor' },
    { email: 'nurse@medipulse.ai', role: 'Nurse' },
    { email: 'reception@medipulse.ai', role: 'Reception' },
    { email: 'patient@medipulse.ai', role: 'Patient' },
  ]

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your dashboard">
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <AuthError message={error} />
              <AuthField icon={Mail} label="Email address" type="email" autoComplete="username" value={email} onChange={setEmail} />
              <PasswordField label="Password" autoComplete="current-password" value={password} onChange={setPassword} />
              <p className="!mt-2 text-right text-[13px]">
                <Link href="/forgot-password" className="font-semibold text-forest-3 hover:underline">Forgot password?</Link>
              </p>

              <Button type="submit" size="lg" disabled={isLoading} className="w-full !rounded-xl">
                {isLoading ? 'Signing in…' : 'Sign in'}
              </Button>
            </form>
            <p className="mt-5 text-center text-[13.5px] text-fg-muted">
              New patient? <Link href="/signup" className="font-semibold text-forest-3 hover:underline">Create an account</Link>
            </p>

            <div className="mt-8 flex items-center gap-3 text-[12px] text-fg-subtle">
              <span className="h-px flex-1 bg-line" />
              or use a demo account
              <span className="h-px flex-1 bg-line" />
            </div>
            <div className="mt-4 grid grid-cols-5 gap-1 rounded-xl bg-surface-2 p-1">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  type="button"
                  title={account.email}
                  aria-pressed={email === account.email}
                  onClick={() => {
                    setEmail(account.email)
                    setPassword('password123')
                    setError('')
                  }}
                  className="rounded-lg py-2 text-[12px] font-medium text-fg-muted transition-colors hover:text-fg aria-pressed:bg-surface aria-pressed:text-fg aria-pressed:shadow-sm"
                >
                  {account.role}
                </button>
              ))}
            </div>
            <p className="mt-4 text-center text-[12px] text-fg-subtle">Demo only. Do not enter real patient information.</p>
    </AuthLayout>
  )
}
