/** Initials in a soft tone, picked from the name so a person keeps the same colour. */
export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const initials = name
    .replace(/^Dr\.?\s+/i, '')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  const palette = ['bg-mint text-forest-3', 'bg-sky-soft text-sky', 'bg-amber-soft text-amber', 'bg-surface-3 text-fg']
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold ${palette[name.length % palette.length]}`}
    >
      {initials}
    </span>
  )
}
