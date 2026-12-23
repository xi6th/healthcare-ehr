'use client'

/** The inputs the sign-in, sign-up and reset forms share. */
import { useState } from 'react'
import { AlertCircle, Eye, EyeOff, Lock, type LucideIcon } from 'lucide-react'

export const authInput =
  'h-12 w-full rounded-xl border border-line-2 bg-surface pl-11 pr-4 text-[14px] outline-none transition-[border-color,box-shadow] placeholder:text-fg-subtle focus:border-forest-3 focus:ring-4 focus:ring-forest-3/10'

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> & { label: string; onChange: (value: string) => void }

export function AuthField({ icon: Icon, label, onChange, ...props }: Props & { icon: LucideIcon }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Icon size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle" />
      <input {...props} placeholder={label} onChange={(e) => onChange(e.target.value)} className={authInput} required />
    </label>
  )
}

export function PasswordField({ label, onChange, ...props }: Props) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <Lock size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle" />
      <input {...props} type={show ? 'text' : 'password'} aria-label={label} placeholder={label} onChange={(e) => onChange(e.target.value)} className={`${authInput} pr-12`} required />
      <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-fg-subtle hover:text-fg">
        {show ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  )
}

export function AuthError({ message }: { message: string }) {
  return message ? (
    <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-rose/25 bg-rose-soft p-3.5 text-[13px] text-rose">
      <AlertCircle size={16} className="mt-0.5 shrink-0" />
      <p>{message}</p>
    </div>
  ) : null
}
