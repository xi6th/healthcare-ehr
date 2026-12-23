'use client'

/** The frame every signed-out and access screen shares: the showcase on the left, the task on the right. */
import { motion, MotionConfig } from 'framer-motion'
import { Heart, Moon, Sun } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { useTheme } from '@/components/ui/theme'
import { revealThemeChange } from '@/components/ui/themeReveal'

export function AuthLayout({ title, subtitle, wide, children }: { title: string; subtitle: string; wide?: boolean; children: React.ReactNode }) {
  const { theme, toggle } = useTheme()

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
            className={`relative mx-auto w-full ${wide ? 'max-w-[560px]' : 'max-w-[400px]'}`}
          >
            <div className="flex items-center justify-center gap-2.5">
              <Logo size={32} />
              <span className="text-[18px] font-semibold tracking-[-0.02em]">
                MediPulse<span className="text-forest-3">.ai</span>
              </span>
            </div>
            <h1 className="mt-7 text-center text-[30px] font-semibold tracking-[-0.03em]">{title}</h1>
            <p className="mt-1 text-center text-[14px] text-fg-muted">{subtitle}</p>
            {children}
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
