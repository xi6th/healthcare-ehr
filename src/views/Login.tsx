'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Mail, Lock, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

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
    { email: 'admin@medipulse.ai', role: 'Admin', desc: 'Full system control' },
    { email: 'doctor@medipulse.ai', role: 'Doctor', desc: 'Patient care & records' },
    { email: 'nurse@medipulse.ai', role: 'Nurse', desc: 'Patient assistance' },
    { email: 'reception@medipulse.ai', role: 'Receptionist', desc: 'Appointments & billing' },
    { email: 'patient@medipulse.ai', role: 'Patient', desc: 'Personal health portal' },
  ]

  return (
    <div className="min-h-screen bg-bg text-fg flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Logo size={48} />
            <div>
              <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-fg">
                MediPulse<span className="text-forest-3">.ai</span>
              </h1>
              <p className="text-fg-muted">Electronic Health Records</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-fg">
              Healthcare Management Made Simple
            </h2>
            <p className="text-fg-muted text-lg">
              Access patient records, manage appointments, prescribe medications, and collaborate with your healthcare team—all in one secure platform.
            </p>
          </div>

          {/* Demo Accounts */}
          <div className="bg-surface rounded-2xl p-6 border border-line">
            <h3 className="font-semibold text-fg mb-4">Demo Accounts</h3>
            <div className="space-y-3">
              {demoAccounts.map((account, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setEmail(account.email)
                    setPassword('password123')
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-line hover:border-forest/25 hover:bg-mint transition-all text-left group"
                >
                  <div>
                    <p className="font-medium text-fg">{account.role}</p>
                    <p className="text-xs text-fg-muted">{account.desc}</p>
                    <p className="text-xs text-forest-3 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {account.email}
                    </p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-line-2 group-hover:bg-forest-2 transition-colors" />
                </button>
              ))}
            </div>
            <p className="text-xs text-fg-subtle mt-4">Password for all accounts: password123</p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-surface rounded-2xl border border-line p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-fg mb-2">Welcome Back</h2>
            <p className="text-fg-muted">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="flex items-center gap-3 p-4 bg-rose-soft border border-rose/25 rounded-lg text-rose">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-fg mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-fg-subtle" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@medipulse.ai"
                  className="w-full pl-11 pr-4 py-3 h-11 rounded-xl border border-line-2 bg-surface text-[14px] outline-none transition-[border-color,box-shadow] focus:border-forest-3 focus:ring-4 focus:ring-forest-3/10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-fg mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-fg-subtle" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 h-11 rounded-xl border border-line-2 bg-surface text-[14px] outline-none transition-[border-color,box-shadow] focus:border-forest-3 focus:ring-4 focus:ring-forest-3/10"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-forest-3 rounded border-line-2 focus:ring-forest" />
                <span className="text-sm text-fg-muted">Remember me</span>
              </label>
              <a href="#" className="text-sm text-forest-3 hover:text-forest-3 font-medium">
                Forgot password?
              </a>
            </div>

            <Button type="submit" size="lg" disabled={isLoading} className="w-full">
              {isLoading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-line">
            <p className="text-center text-sm text-fg-muted">
              Don&apos;t have an account?{' '}
              <a href="#" className="text-forest-3 hover:text-forest-3 font-medium">
                Contact your administrator
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
