'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CircleCheck, Mail } from 'lucide-react'

import { AuthError, AuthField, PasswordField } from '@/components/AuthField'
import { AuthLayout } from '@/components/AuthLayout'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'

export function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 8) return setError('Use at least 8 characters for your password.')
    if (password !== confirm) return setError('The two passwords do not match.')
    setError('')
    setBusy(true)
    const problem = await resetPassword(email.trim(), password)
    setBusy(false)
    if (problem) setError(problem)
    else setDone(true)
  }

  return (
    <AuthLayout title="Reset password" subtitle="This demo sends no email, so set the new password here.">
      {done ? (
        <div className="mt-8 space-y-4">
          <p role="status" className="flex items-start gap-2.5 rounded-xl bg-mint p-3.5 text-[13px] text-forest-3">
            <CircleCheck size={16} className="mt-0.5 shrink-0" /> Your password has been changed.
          </p>
          <Link href="/login" className="flex h-12 w-full items-center justify-center rounded-xl bg-forest text-[14px] font-semibold text-white hover:opacity-90">Sign in</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4">
          <AuthError message={error} />
          <AuthField icon={Mail} label="Email address" type="email" value={email} onChange={setEmail} autoComplete="email" />
          <PasswordField label="New password" value={password} onChange={setPassword} autoComplete="new-password" />
          <PasswordField label="Confirm new password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          <Button type="submit" size="lg" disabled={busy} className="w-full !rounded-xl">{busy ? 'Saving…' : 'Set new password'}</Button>
          <p className="text-center text-[13.5px] text-fg-muted">
            <Link href="/login" className="font-semibold text-forest-3 hover:underline">Back to sign in</Link>
          </p>
        </form>
      )}
      <p className="mt-4 text-center text-[12px] text-fg-subtle">The five demo accounts always use the demo password.</p>
    </AuthLayout>
  )
}
