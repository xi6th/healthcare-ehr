'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Building2, Mail, User } from 'lucide-react'

import { AuthError, AuthField, PasswordField } from '@/components/AuthField'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'

/** Two fields to a row where there is room for both, one where there is not. */
const pair = 'grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4'

export function SignUp() {
  const { register } = useAuth()
  const router = useRouter()
  const [name, setName] = useState('')
  const [organization, setOrganization] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!organization.trim()) return setError('Enter your organisation.')
    if (!name.trim()) return setError('Enter your name.')
    if (password.length < 8) return setError('Use at least 8 characters for your password.')
    if (password !== confirm) return setError('The two passwords do not match.')
    setError('')
    setBusy(true)
    const problem = await register({ name: name.trim(), organization: organization.trim(), email: email.trim(), password })
    setBusy(false)
    if (problem) setError(problem)
    else router.push('/')
  }

  return (
    <AuthLayout wide title="Create your account" subtitle="For patients. Staff accounts are set up by an administrator.">
      <form onSubmit={submit} className="mt-8 space-y-4">
        <AuthError message={error} />
        <AuthField icon={Building2} label="Organisation (hospital or clinic)" value={organization} onChange={setOrganization} autoComplete="organization" />
        <div className={pair}>
          <AuthField icon={User} label="Full name" value={name} onChange={setName} autoComplete="name" />
          <AuthField icon={Mail} label="Email address" type="email" value={email} onChange={setEmail} autoComplete="email" />
        </div>
        <div className={pair}>
          <PasswordField label="Password (8+ characters)" value={password} onChange={setPassword} autoComplete="new-password" />
          <PasswordField label="Confirm password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
        </div>
        <Button type="submit" size="lg" disabled={busy} className="w-full !rounded-xl">{busy ? 'Creating…' : 'Create account'}</Button>
      </form>
      <p className="mt-6 text-center text-[13.5px] text-fg-muted">
        Already have an account? <Link href="/login" className="font-semibold text-forest-3 hover:underline">Sign in</Link>
      </p>
      <p className="mt-4 text-center text-[12px] text-fg-subtle">Demo only. The account is saved in this browser. Do not use a real password.</p>
    </AuthLayout>
  )
}
