/** MediPulse mark: a pulse line in the forest tile, with the lime dot of the design system. */
export function Logo({ size = 28, inverted = false }: { size?: number; inverted?: boolean }) {
  const ink = inverted ? '#0b3d2e' : '#ffffff'
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden>
      <rect width="28" height="28" rx="9" fill={inverted ? '#ffffff' : '#0b3d2e'} />
      <path d="M5 15h4l2.5-6 4 11 2.5-5h5" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21.5" cy="7.5" r="2.6" fill="#c6f36b" />
    </svg>
  )
}
