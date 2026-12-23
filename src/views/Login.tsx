'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { motion, MotionConfig } from 'framer-motion'
import { Mail, Lock, AlertCircle, Eye, EyeOff, Sun, Moon, Heart } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { useTheme } from '@/components/ui/theme'
import { revealThemeChange } from '@/components/ui/themeReveal'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const { theme, toggle } = useTheme()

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

  const field =
    'h-12 w-full rounded-xl border border-line-2 bg-surface pl-11 pr-4 text-[14px] outline-none transition-[border-color,box-shadow] placeholder:text-fg-subtle focus:border-forest-3 focus:ring-4 focus:ring-forest-3/10'

  return (
    <MotionConfig reducedMotion="user">
      <main className="grid min-h-screen bg-surface text-fg lg:grid-cols-[1.1fr_1fr]">
        <button
          type="button"
          onClick={(e) => revealThemeChange(e, toggle)}
          aria-label="Switch theme"
          className="absolute right-4 top-4 z-10 rounded-full border border-line bg-surface p-2.5 text-fg-muted transition-colors hover:text-fg"
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <Showcase />

        <div className="relative flex flex-col justify-center overflow-hidden px-6 py-16 sm:px-12">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="relative mx-auto w-full max-w-[400px]"
          >
            <div className="flex items-center justify-center gap-2.5">
              <Logo size={32} />
              <span className="text-[18px] font-semibold tracking-[-0.02em]">
                MediPulse<span className="text-forest-3">.ai</span>
              </span>
            </div>
            <h1 className="mt-7 text-center text-[30px] font-semibold tracking-[-0.03em]">Welcome back</h1>
            <p className="mt-1 text-center text-[14px] text-fg-muted">Sign in to your dashboard</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {error && (
                <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-rose/25 bg-rose-soft p-3.5 text-[13px] text-rose">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <label className="relative block">
                <span className="sr-only">Email address</span>
                <Mail size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle" />
                <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className={field} required />
              </label>

              <div className="relative">
                <Lock size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  aria-label="Password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className={`${field} pr-12`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-fg-subtle hover:text-fg"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <Button type="submit" size="lg" disabled={isLoading} className="w-full !rounded-xl">
                {isLoading ? 'Signing in…' : 'Sign in'}
              </Button>
            </form>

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
          </motion.div>
        </div>
      </main>
    </MotionConfig>
  )
}

/** One heartbeat, 300 units wide, starting and ending on the baseline. */
const BEAT = 'h90l14-12 14 12h22l10 14 16-74 16 96 12-36h40l18-18 18 18h30'

/** Resting rate shown on the monitor. The timings in globals.css (.ecg-*) are worked out from it. */
const BPM = 72

function Trace({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 2100 120" className={`absolute inset-0 h-full w-full overflow-visible ${className}`} preserveAspectRatio="none">
      <path d={`M0 70${BEAT.repeat(7)}`} fill="none" stroke="#c6f36b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/**
 * A heart monitor at a resting human rate: a bright sweep redraws a faint trace, led by a dot,
 * while the heart icon beats in time. Decorative, and still for people who ask for reduced motion.
 */
function LivePulse() {
  return (
    <div aria-hidden className="relative">
      <div className="mb-3 flex items-center justify-end gap-2.5 px-12 xl:px-16">
        <Heart size={20} className="ecg-heart fill-[#c6f36b] text-[#c6f36b]" />
        <span className="font-mono text-[26px] font-semibold leading-none">{BPM}</span>
        <span className="text-[12px] text-white/50">bpm, resting</span>
      </div>
      <div className="relative h-32">
        <Trace className="opacity-20" />
        <Trace className="ecg-sweep drop-shadow-[0_0_6px_rgba(198,243,107,0.6)]" />
        <span className="ecg-dot absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#eaffb8] shadow-[0_0_12px_4px_rgba(198,243,107,0.7)]" />
      </div>
    </div>
  )
}

/** Decorative left panel. The figure is illustrative, so the trace is hidden from screen readers. */
function Showcase() {
  return (
    <div className="relative hidden flex-col justify-between overflow-hidden bg-[#08261d] py-12 text-white lg:flex xl:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_55%,black,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 h-[520px] w-[520px] rounded-full bg-[#c6f36b]/10 blur-3xl" />

      <p className="relative px-12 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50 xl:px-16">Electronic health records</p>

      <LivePulse />

      <div className="relative px-12 xl:px-16">
        <h2 className="max-w-[560px] text-[38px] font-semibold leading-[1.08] tracking-[-0.035em] xl:text-[52px]">
          Every patient,
          <br />
          <span className="text-[#c6f36b]">one clear picture.</span>
        </h2>
        <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-white/60">
          Records, vitals, appointments and prescribing for your whole care team.
        </p>
        <ul className="mt-10 flex max-w-[520px] divide-x divide-white/10 border-t border-white/10 pt-5 text-[13px] text-white/70">
          {['Watch vitals live', 'Draft notes with AI', 'Match blood donors'].map((item) => (
            <li key={item} className="flex-1 px-4 first:pl-0">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
